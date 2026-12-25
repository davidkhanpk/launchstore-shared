/**
 * build-registry.ts
 *
 * Walks src/puck/components/**\/*.meta.ts, validates each with Zod, and
 * produces:
 *   - dist/registry.json   (consumed by launchstore backend as AI registry)
 *   - dist/registry.d.ts   (typed access)
 *
 * T-003 implementation:
 *   - Zod validation of each meta file (name unique, props schema valid)
 *   - Sortable by category → name
 *   - Per-category groupings for Tier 3 discovery
 *   - Emits a `propSchema` snapshot for the backend's procedural judges
 *   - Completes each meta's props from the block itself: its fields and its
 *     defaults, read from the source without running the block, spreads
 *     followed into the modules they come from. And `byPageType`, which pages
 *     hold which blocks (E09-T01)
 *
 * T-003 next steps (T-006, future epics):
 *   - Auto-embed each component for semantic `discover_components` search
 *   - Per-environment overrides (e.g. a different description for a "test" environment)
 */

import { writeFileSync, mkdirSync, existsSync, readdirSync, statSync, readFileSync } from 'node:fs';
import { join, dirname, basename, relative, sep } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { z } from 'zod';
import ts from 'typescript';
import { RULE_PAGE_TYPES, categoriesForPageType, pageTypesOfBlock } from '../src/puck/page-type-scoping';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PKG_ROOT = join(__dirname, '..');
const COMPONENTS_DIR = join(PKG_ROOT, 'src', 'puck', 'components');
const DIST_DIR = join(PKG_ROOT, 'dist');

// ─── Zod schemas ─────────────────────────────────────────────────────────

const PropDefSchema = z.object({
  type: z.enum(['string', 'number', 'boolean', 'enum', 'color', 'array', 'object']),
  required: z.boolean().optional(),
  description: z.string().optional(),
  options: z.array(z.string()).optional(),
  min: z.number().optional(),
  max: z.number().optional(),
}).passthrough();

const MetaSchema = z.object({
  name: z.string().min(1),
  // Other names a consumer may register this block under. Saved templates
  // keep whichever name they were built with.
  aliases: z.array(z.string().min(1)).default([]),
  label: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  intent: z.array(z.string()).default([]),
  visualRole: z.string().optional(),
  dataDeps: z.array(z.string()).default([]),
  copyFields: z.array(z.string()).default([]),
  themeable: z.array(z.string()).default([]),
  a11yRisk: z.enum(['low', 'medium', 'high']).default('low'),
  mobileBehavior: z.string().optional(),
  searchTags: z.array(z.string()).default([]),
  props: z.record(z.string(), PropDefSchema).default({}),
}).passthrough();

// ─── Discovery ───────────────────────────────────────────────────────────

function walkMetaFiles(dir: string, accumulator: string[] = []): string[] {
  if (!existsSync(dir)) return accumulator;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      walkMetaFiles(full, accumulator);
    } else if (entry.endsWith('.meta.ts')) {
      accumulator.push(full);
    }
  }
  return accumulator;
}

interface CompiledEntry {
  name: string;
  aliases: string[];
  label: string;
  description: string;
  category: string;
  /** The page types of a theme that hold this block, from its category and its name (E09-T01, E12-T03). Filled in `main`. */
  pageTypes?: string[];
  intent: string[];
  visualRole?: string;
  dataDeps: string[];
  copyFields: string[];
  themeable: string[];
  a11yRisk: 'low' | 'medium' | 'high';
  mobileBehavior?: string;
  searchTags: string[];
  /** Map of prop name → serializable prop definition (drives the AI prompt): what the meta declares, completed from the block's fields */
  propSchema: Record<string, z.infer<typeof PropDefSchema>>;
  /** Map of prop name → JSON Schema (for the procedural judge's T-016 validator) */
  jsonSchema: Record<string, unknown>;
  /** Real default props from the component's ComponentConfig (fills AI inserts), read as the block has them. */
  defaultProps?: Record<string, unknown>;
  /** True if the component renders one or more Puck <DropZone>s (can hold children). */
  isContainer: boolean;
  /** Literal drop-zone names the component renders (e.g. ["content"], ["column-1","column-2"]). */
  zones: string[];
  /** For components with dynamic zones (e.g. Columns renders column-1, column-2, ...), the static prefix, e.g. "column-". */
  dynamicZonePrefix?: string;
  /** Absolute path of the meta.ts source, for debugging */
  metaPath: string;
}

interface CompiledRegistry {
  /** Schema version — bump when shape changes */
  version: '1.0.0';
  /** ISO timestamp of the build */
  generatedAt: string;
  /** Total count for sanity checks */
  total: number;
  /** Components sorted by category then name */
  entries: CompiledEntry[];
  /** Grouped by category for the AI prompt's tier-3 discovery */
  byCategory: Record<string, CompiledEntry[]>;
  /** Grouped by intent for the AI prompt's intent matching (E2 T-006) */
  byIntent: Record<string, CompiledEntry[]>;
  /** The page types of a theme and the categories of blocks each holds: the one rule (E09-T01) */
  byPageType: Record<string, readonly string[]>;
}

// ─── Compile ─────────────────────────────────────────────────────────────

/**
 * Loads + validates + compiles one meta file.
 * Uses dynamic import because each meta file is `.ts` and we want
 * the build script to work without a separate transpile step.
 */
async function compileOne(metaPath: string): Promise<CompiledEntry> {
  // dynamic import — tsx handles .ts resolution
  // On Windows, absolute paths must be file:// URLs for dynamic import
  const importUrl = sep === '\\' ? pathToFileURL(metaPath).href : metaPath;
  const mod = await import(importUrl);
  const raw = Object.values(mod).find((v) => v && typeof v === 'object' && 'name' in v && 'props' in v);
  if (!raw) {
    throw new Error(`No meta export found in ${metaPath}`);
  }

  const parsed = MetaSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(
      `Invalid meta file ${metaPath}:\n${parsed.error.errors.map((e) => `  ${e.path.join('.')}: ${e.message}`).join('\n')}`,
    );
  }

  const m = parsed.data;
  // The block sits next to its meta. Its fields and defaults complete what the meta says.
  const blockFile = blockFileOf(metaPath, m.name);
  const block = blockFile ? loadBlock(blockFile) : null;
  const propSchema = completeProps(m.props, block);
  return {
    name: m.name,
    aliases: m.aliases,
    label: m.label,
    description: m.description,
    category: m.category,
    intent: m.intent,
    visualRole: m.visualRole,
    dataDeps: m.dataDeps,
    copyFields: m.copyFields,
    themeable: m.themeable,
    a11yRisk: m.a11yRisk,
    mobileBehavior: m.mobileBehavior,
    searchTags: m.searchTags,
    propSchema,
    jsonSchema: zodPropsToJsonSchema(propSchema),
    defaultProps: block?.defaultProps,
    ...loadZones(metaPath, m.name),
    metaPath: relative(PKG_ROOT, metaPath),
  };
}

/**
 * Extract the Puck drop-zone names a component renders (`<DropZone zone="..."/>`)
 * via static AST parsing. This is the ground-truth structural metadata the AI
 * needs so it never has to guess zone names. Returns isContainer + literal zone
 * names, plus a dynamicZonePrefix for components that render zones from a
 * template literal (e.g. Columns renders column-1, column-2, ... -> prefix "column-").
 */
function loadZones(
  metaPath: string,
  name: string,
): { isContainer: boolean; zones: string[]; dynamicZonePrefix?: string } {
  const dir = dirname(metaPath);
  const candidates = [join(dir, `${name}.tsx`), join(dir, `${name}.ts`)];
  for (const file of candidates) {
    if (!existsSync(file)) continue;
    try {
      const src = readFileSync(file, 'utf-8');
      const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      return extractZonesFromSource(sf);
    } catch (err: any) {
      console.warn(`[build-registry] could not parse zones for ${name} from ${file}: ${err.message}`);
    }
  }
  return { isContainer: false, zones: [] };
}

/** Core DropZone extraction from an already-parsed source file. */
function extractZonesFromSource(
  sf: ts.SourceFile,
): { isContainer: boolean; zones: string[]; dynamicZonePrefix?: string } {
  const zones = new Set<string>();
  let dynamicZonePrefix: string | undefined;
  let hasDropZone = false;

  const visit = (node: ts.Node): void => {
    let attrs: ts.JsxAttributes | undefined;
    if (ts.isJsxSelfClosingElement(node) && node.tagName.getText(sf) === 'DropZone') {
      attrs = node.attributes;
    } else if (ts.isJsxOpeningElement(node) && node.tagName.getText(sf) === 'DropZone') {
      attrs = node.attributes;
    }
    if (attrs) {
      hasDropZone = true;
      for (const a of attrs.properties) {
        if (!ts.isJsxAttribute(a) || a.name.getText(sf) !== 'zone' || !a.initializer) continue;
        const init = a.initializer;
        if (ts.isStringLiteralLike(init)) {
          zones.add(init.text);
        } else if (ts.isJsxExpression(init) && init.expression) {
          const e = init.expression;
          if (ts.isStringLiteralLike(e)) zones.add(e.text);
          else if (ts.isTemplateExpression(e)) dynamicZonePrefix = e.head.text;
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);

  if (hasDropZone) {
    return {
      isContainer: true,
      zones: [...zones].sort(),
      ...(dynamicZonePrefix ? { dynamicZonePrefix } : {}),
    };
  }
  return { isContainer: false, zones: [] };
}

/**
 * Auto-derive a registry entry for a component that has a ComponentConfig .tsx
 * but no .meta.ts. Keeps every renderable component first-class in the AI
 * registry (name, category, defaultProps, zones, and a prop schema derived from
 * the default values) without hand-maintaining a meta file. A real .meta.ts,
 * when present, always takes precedence (richer description/intent).
 */
function deriveEntryFromComponent(tsxPath: string): CompiledEntry | null {
  const sf = sourceOf(tsxPath);
  if (!sf) return null;

  let cfg: { name: string; label: string; fields: Record<string, unknown>; defaultProps: Record<string, unknown> } | null = null;
  const visit = (node: ts.Node): void => {
    if (cfg) return;
    if (
      ts.isVariableStatement(node) &&
      node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    ) {
      for (const decl of node.declarationList.declarations) {
        if (
          ts.isIdentifier(decl.name) &&
          decl.initializer &&
          ts.isObjectLiteralExpression(decl.initializer)
        ) {
          const obj = decl.initializer;
          const hasRender = obj.properties.some(
            (p) => (ts.isPropertyAssignment(p) || ts.isMethodDeclaration(p)) && p.name?.getText(sf) === 'render',
          );
          if (!hasRender) continue;
          const labelProp = obj.properties.find(
            (p) => ts.isPropertyAssignment(p) && p.name?.getText(sf) === 'label',
          );
          const label =
            labelProp && ts.isPropertyAssignment(labelProp) && ts.isStringLiteralLike(labelProp.initializer)
              ? labelProp.initializer.text
              : decl.name.text;
          const dpProp = obj.properties.find(
            (p) => ts.isPropertyAssignment(p) && p.name?.getText(sf) === 'defaultProps',
          );
          const fieldsProp = obj.properties.find(
            (p) => ts.isPropertyAssignment(p) && p.name?.getText(sf) === 'fields',
          );
          // Read as the block has them, its spreads included.
          const read = (prop: ts.ObjectLiteralElementLike | undefined): Record<string, unknown> => {
            const value = prop && ts.isPropertyAssignment(prop) ? readValue(prop.initializer, sf) : {};
            return isPlainObject(value) ? value : {};
          };
          cfg = { name: decl.name.text, label, fields: read(fieldsProp), defaultProps: read(dpProp) };
          return;
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  if (!cfg) return null;
  const c = cfg as { name: string; label: string; fields: Record<string, unknown>; defaultProps: Record<string, unknown> };

  const zoneInfo = extractZonesFromSource(sf);
  const propSchema = completeProps({}, c);
  const words = c.name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase().split(/\s+/).filter(Boolean);

  return {
    name: c.name,
    aliases: [],
    label: c.label,
    description: `${c.label} component (auto-derived).`,
    category: categoryFromPath(tsxPath),
    intent: words,
    dataDeps: [],
    copyFields: [],
    themeable: [],
    a11yRisk: 'low',
    searchTags: words,
    propSchema,
    jsonSchema: zodPropsToJsonSchema(propSchema),
    defaultProps: c.defaultProps,
    isContainer: zoneInfo.isContainer,
    zones: zoneInfo.zones,
    ...(zoneInfo.dynamicZonePrefix ? { dynamicZonePrefix: zoneInfo.dynamicZonePrefix } : {}),
    metaPath: `${relative(PKG_ROOT, tsxPath)} (auto-derived)`,
  };
}

/** Category = the path segment immediately under components/. */
function categoryFromPath(fp: string): string {
  const norm = fp.replace(/\\/g, '/');
  const m = norm.match(/\/components\/([^/]+)\//);
  return m ? m[1] : 'misc';
}

/** Walk for component .tsx files (potential ComponentConfig exports). */
function walkComponentFiles(dir: string, acc: string[] = []): string[] {
  if (!existsSync(dir)) return acc;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) walkComponentFiles(full, acc);
    else if (entry.endsWith('.tsx')) acc.push(full);
  }
  return acc;
}


// ─── Reading a block ─────────────────────────────────────────────────────

type PropDef = z.infer<typeof PropDefSchema>;

/** The fields and the defaults of a block, as far as the reader could make them out. */
type Block = { fields: Record<string, unknown>; defaultProps: Record<string, unknown> };

/** A value the reader could not make out. It is left out, never guessed. */
const UNKNOWN = Symbol('unknown');

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const sourceCache = new Map<string, ts.SourceFile | null>();

/** The source file at a path, parsed once. Null when there is none. */
function sourceOf(file: string): ts.SourceFile | null {
  if (sourceCache.has(file)) return sourceCache.get(file) ?? null;
  let sf: ts.SourceFile | null = null;
  if (existsSync(file) && statSync(file).isFile()) {
    try {
      sf = ts.createSourceFile(file, readFileSync(file, 'utf-8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    } catch {
      sf = null;
    }
  }
  sourceCache.set(file, sf);
  return sf;
}

/** Where a relative import leads: the file with either extension, or the folder's index. */
function resolveImport(specifier: string, fromFile: string): string | null {
  if (!specifier.startsWith('.')) return null;
  const base = join(dirname(fromFile), specifier);
  for (const file of [`${base}.ts`, `${base}.tsx`, join(base, 'index.ts'), join(base, 'index.tsx'), base]) {
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

/** The module a statement imports a name from, and the name there. Null when it does not. */
function importOf(statement: ts.Statement, name: string): { from: string; name: string } | null {
  if (ts.isImportDeclaration(statement) && statement.importClause) {
    const clause = statement.importClause;
    const from = (statement.moduleSpecifier as ts.StringLiteral).text;
    if (clause.name && clause.name.text === name) return { from, name: 'default' };
    if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
      for (const spec of clause.namedBindings.elements) {
        if (spec.name.text === name) return { from, name: spec.propertyName?.text ?? name };
      }
    }
  }
  if (ts.isExportDeclaration(statement) && statement.moduleSpecifier && statement.exportClause && ts.isNamedExports(statement.exportClause)) {
    const from = (statement.moduleSpecifier as ts.StringLiteral).text;
    for (const spec of statement.exportClause.elements) {
      if (spec.name.text === name) return { from, name: spec.propertyName?.text ?? name };
    }
  }
  return null;
}

/** The value of a constant: declared in the file, or imported from another. */
function readConstant(name: string, sf: ts.SourceFile, depth: number, trail: readonly string[]): unknown {
  if (depth > 40 || trail.includes(sf.fileName)) return UNKNOWN;
  for (const statement of sf.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const decl of statement.declarationList.declarations) {
      if (ts.isIdentifier(decl.name) && decl.name.text === name && decl.initializer) {
        return readValue(decl.initializer, sf, depth + 1, trail);
      }
    }
  }
  if (name === 'default') {
    for (const statement of sf.statements) {
      if (ts.isExportAssignment(statement) && !statement.isExportEquals) return readValue(statement.expression, sf, depth + 1, trail);
    }
  }
  for (const statement of sf.statements) {
    const imported = importOf(statement, name);
    if (!imported) continue;
    const file = resolveImport(imported.from, sf.fileName);
    const target = file ? sourceOf(file) : null;
    return target ? readConstant(imported.name, target, depth + 1, [...trail, sf.fileName]) : UNKNOWN;
  }
  return UNKNOWN;
}

/**
 * What an expression in a source file stands for: literals, arrays, objects,
 * constants and the spreads of both, here or in a module the file imports.
 * Anything else is `UNKNOWN`.
 */
function readValue(node: ts.Expression, sf: ts.SourceFile, depth = 0, trail: readonly string[] = []): unknown {
  if (depth > 40) return UNKNOWN;
  if (
    ts.isParenthesizedExpression(node) ||
    ts.isAsExpression(node) ||
    ts.isSatisfiesExpression(node) ||
    ts.isTypeAssertionExpression(node) ||
    ts.isNonNullExpression(node)
  ) {
    return readValue(node.expression, sf, depth + 1, trail);
  }
  if (ts.isStringLiteralLike(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken) {
    const inner = readValue(node.operand, sf, depth + 1, trail);
    return typeof inner === 'number' ? -inner : UNKNOWN;
  }
  if (ts.isArrayLiteralExpression(node)) {
    const out: unknown[] = [];
    for (const element of node.elements) {
      if (ts.isSpreadElement(element)) {
        const spread = readValue(element.expression, sf, depth + 1, trail);
        if (Array.isArray(spread)) out.push(...spread);
        continue;
      }
      const value = readValue(element, sf, depth + 1, trail);
      if (value !== UNKNOWN) out.push(value);
    }
    return out;
  }
  if (ts.isObjectLiteralExpression(node)) {
    const out: Record<string, unknown> = {};
    for (const prop of node.properties) {
      if (ts.isSpreadAssignment(prop)) {
        const spread = readValue(prop.expression, sf, depth + 1, trail);
        if (isPlainObject(spread)) Object.assign(out, spread);
        continue;
      }
      if (!ts.isPropertyAssignment(prop) || !(ts.isIdentifier(prop.name) || ts.isStringLiteralLike(prop.name))) continue;
      const value = readValue(prop.initializer, sf, depth + 1, trail);
      if (value !== UNKNOWN) out[prop.name.text] = value;
    }
    return out;
  }
  if (ts.isIdentifier(node)) return readConstant(node.text, sf, depth + 1, trail);
  if (
    ts.isCallExpression(node) &&
    node.arguments.length === 1 &&
    ts.isPropertyAccessExpression(node.expression) &&
    node.expression.getText(sf) === 'Object.freeze'
  ) {
    return readValue(node.arguments[0], sf, depth + 1, trail);
  }
  return UNKNOWN;
}

/** The ComponentConfig of a source file: the object literal that has a `render`. */
function findConfig(sf: ts.SourceFile): ts.ObjectLiteralExpression | null {
  let found: ts.ObjectLiteralExpression | null = null;
  const visit = (node: ts.Node): void => {
    if (found) return;
    if (ts.isObjectLiteralExpression(node)) {
      const names = new Set(node.properties.filter((p) => p.name).map((p) => p.name!.getText(sf)));
      if (names.has('render') && (names.has('defaultProps') || names.has('fields'))) {
        found = node;
        return;
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return found;
}

function propOf(config: ts.ObjectLiteralExpression, key: string): ts.Expression | undefined {
  for (const prop of config.properties) {
    if (ts.isPropertyAssignment(prop) && (ts.isIdentifier(prop.name) || ts.isStringLiteralLike(prop.name)) && prop.name.text === key) {
      return prop.initializer;
    }
  }
  return undefined;
}

/**
 * The fields and the defaultProps of a block, read from its source without
 * running it. Many blocks import a stylesheet for its side effect, which a
 * build cannot execute. The reader follows a spread into the module it comes
 * from, so a shared group of fields is read as the block has it.
 */
function loadBlock(file: string): Block | null {
  const sf = sourceOf(file);
  const config = sf ? findConfig(sf) : null;
  if (!sf || !config) return null;
  const read = (key: string): Record<string, unknown> => {
    const init = propOf(config, key);
    const value = init ? readValue(init, sf) : {};
    return isPlainObject(value) ? value : {};
  };
  return { fields: read('fields'), defaultProps: read('defaultProps') };
}

/** The label of a field as a sentence: the first word as it is, the others in lower case unless they carry more (IDs, URL). */
function sentence(label: string): string {
  const text = label.trim().replace(/[.\s]+$/, '');
  if (!text) return '';
  const words = text.split(' ').map((word, i) => (i > 0 && /^[A-Z][a-z]{1,}[),.]?$/.test(word) ? word.toLowerCase() : word));
  return `${words.join(' ')}.`;
}

/** The prop a field of a block describes. */
function propDefOf(key: string, field: Record<string, unknown>, hasDefault: boolean): PropDef {
  const kind = typeof field.type === 'string' ? field.type : '';
  const options = (Array.isArray(field.options) ? field.options : [])
    .map((option) => (isPlainObject(option) ? option.value : option))
    .filter((option): option is string | number | boolean => ['string', 'number', 'boolean'].includes(typeof option))
    .map(String);
  let type: PropDef['type'] = 'string';
  if (kind === 'number') type = 'number';
  else if (kind === 'checkbox') type = 'boolean';
  else if (kind === 'radio') type = options.every((option) => option === 'true' || option === 'false') ? 'boolean' : 'enum';
  else if (kind === 'select') type = 'enum';
  else if (kind === 'array') type = 'array';
  else if (kind === 'object') type = 'object';
  else if (/color$/i.test(key) || /^gradient(From|To)$/i.test(key)) type = 'color';

  const def: PropDef = { type, required: hasDefault } as PropDef;
  const label = typeof field.label === 'string' ? sentence(field.label) : '';
  if (label) def.description = label;
  if (type === 'enum' && options.length > 0) def.options = options;
  if (typeof field.min === 'number') def.min = field.min;
  if (typeof field.max === 'number') def.max = field.max;
  return def;
}

let completedBlocks = 0;
let completedProps = 0;
let unreadProps = 0;

/**
 * The props of the registry: those the meta declares, then those the block
 * reads and the meta does not say. The metas were written before the blocks
 * took their shared groups of fields, and lagged by hundreds of props (E04,
 * open item 2). A prop the meta declares keeps what the meta says of it.
 */
function completeProps(declared: Record<string, PropDef>, block: Block | null): Record<string, PropDef> {
  const out: Record<string, PropDef> = { ...declared };
  if (!block) return out;
  const before = Object.keys(out).length;
  // Counted for the log: a data prop the block reads from its page, or a name the block no longer has.
  if (before > 0) unreadProps += Object.keys(out).filter((key) => !(key in block.fields) && !(key in block.defaultProps)).length;
  for (const [key, field] of Object.entries(block.fields)) {
    if (!(key in out) && isPlainObject(field)) out[key] = propDefOf(key, field, key in block.defaultProps);
  }
  for (const [key, value] of Object.entries(block.defaultProps)) {
    if (key in out || value === undefined) continue;
    const type: PropDef['type'] =
      typeof value === 'number' ? 'number' : typeof value === 'boolean' ? 'boolean' : Array.isArray(value) ? 'array' : isPlainObject(value) ? 'object' : 'string';
    out[key] = { type, required: true } as PropDef;
  }
  const added = Object.keys(out).length - before;
  // Counted for the log: what a meta left out and the block said.
  if (added > 0 && before > 0) {
    completedBlocks++;
    completedProps += added;
  }
  return out;
}

/**
 * The file of a block next to its meta. It is named after the block, or after
 * the meta (`hero.meta.ts` for `Hero.tsx`), in the folder of the meta or in a
 * folder of its own; a folder that holds one block gives that one. Null when
 * there is none.
 */
function blockFileOf(metaPath: string, name: string): string | null {
  const dir = dirname(metaPath);
  const stem = basename(metaPath).replace(/\.meta\.ts$/, '');
  const pascal = (text: string) => text.split(/[-_.]+/).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join('');
  const fromStem = pascal(stem);
  const candidates = [
    join(dir, `${name}.tsx`),
    join(dir, `${name}.ts`),
    join(dir, `${fromStem}.tsx`),
    join(dir, `${fromStem}.ts`),
    join(dir, name, `${name}.tsx`),
    join(dir, pascal(name), `${pascal(name)}.tsx`),
    join(dir, fromStem, `${fromStem}.tsx`),
  ];
  for (const file of candidates) {
    const sf = sourceOf(file);
    if (sf && findConfig(sf)) return file;
  }
  const blocks = readdirSync(dir)
    .filter((entry) => entry.endsWith('.tsx'))
    .map((entry) => join(dir, entry))
    .filter((file) => findConfig(sourceOf(file)!));
  return blocks.length === 1 ? blocks[0] : null;
}

function zodPropsToJsonSchema(props: Record<string, z.infer<typeof PropDefSchema>>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [name, p] of Object.entries(props)) {
    out[name] = { type: p.type, ...p };
  }
  return out;
}

// ─── Main ────────────────────────────────────────────────────────────────

async function main() {
  if (!existsSync(DIST_DIR)) mkdirSync(DIST_DIR, { recursive: true });

  const metaFiles = walkMetaFiles(COMPONENTS_DIR);
  if (metaFiles.length === 0) {
    console.warn(`[build-registry] No meta files found under ${COMPONENTS_DIR}`);
  }

  const entries: CompiledEntry[] = [];
  for (const metaPath of metaFiles) {
    try {
      entries.push(await compileOne(metaPath));
    } catch (err: any) {
      console.error(`[build-registry] ${err.message}`);
      process.exit(1);
    }
  }

  // Auto-derive entries for components that render (have a ComponentConfig .tsx)
  // but have NO .meta.ts, so every renderable component is first-class in the AI
  // registry. A real meta always wins.
  const covered = new Set(entries.map((e) => e.name));
  let derivedCount = 0;
  for (const tsxPath of walkComponentFiles(COMPONENTS_DIR)) {
    const entry = deriveEntryFromComponent(tsxPath);
    if (entry && !covered.has(entry.name)) {
      entries.push(entry);
      covered.add(entry.name);
      derivedCount++;
    }
  }
  if (derivedCount > 0) {
    console.log(`[build-registry] auto-derived ${derivedCount} meta-less component(s)`);
  }

  // Validate uniqueness. Consumers look a block up by name or by alias, so a
  // name, an alias and another entry's name must never collide.
  const names = new Set<string>();
  for (const e of entries) {
    if (names.has(e.name)) {
      throw new Error(`Duplicate component name: ${e.name}`);
    }
    names.add(e.name);
  }
  const aliasOwners = new Map<string, string>();
  for (const e of entries) {
    for (const alias of e.aliases) {
      if (names.has(alias)) {
        throw new Error(`Alias "${alias}" of ${e.name} is already a component name`);
      }
      if (aliasOwners.has(alias)) {
        throw new Error(`Alias "${alias}" is declared by both ${aliasOwners.get(alias)} and ${e.name}`);
      }
      aliasOwners.set(alias, e.name);
    }
  }

  // Sort + group
  entries.sort((a, b) => {
    if (a.category !== b.category) return a.category.localeCompare(b.category);
    return a.name.localeCompare(b.name);
  });

  // Which pages hold each block comes from the one rule, not from a copy in a consumer (E09-T01).
  // The backend reads only this file, so the rule travels in it: whole, with the page types
  // of the old editors, which it still scopes. A block's own `pageTypes` are the rule for that
  // block, name included (E12-T03): the seven product blocks of the product card, the form
  // fields that never sit on a page, the blocks that go beyond their category.
  for (const e of entries) e.pageTypes = pageTypesOfBlock(e.category, e.name);
  const byPageType: Record<string, readonly string[]> = {};
  for (const pageType of RULE_PAGE_TYPES) {
    byPageType[pageType] = categoriesForPageType(pageType) as readonly string[];
  }

  const byCategory: Record<string, CompiledEntry[]> = {};
  const byIntent: Record<string, CompiledEntry[]> = {};
  for (const e of entries) {
    (byCategory[e.category] ??= []).push(e);
    for (const intent of e.intent) {
      (byIntent[intent] ??= []).push(e);
    }
  }

  const registry: CompiledRegistry = {
    version: '1.0.0',
    generatedAt: new Date().toISOString(),
    total: entries.length,
    entries,
    byCategory,
    byIntent,
    byPageType,
  };

  writeFileSync(join(DIST_DIR, 'registry.json'), JSON.stringify(registry, null, 2) + '\n');

  const dts = `// Auto-generated by scripts/build-registry.ts. Do not edit.
export const REGISTRY_VERSION = '1.0.0';
export interface CompiledEntry {
  name: string;
  aliases: string[];
  label: string;
  description: string;
  category: string;
  pageTypes: string[];
  intent: string[];
  visualRole?: string;
  dataDeps: string[];
  copyFields: string[];
  themeable: string[];
  a11yRisk: 'low' | 'medium' | 'high';
  mobileBehavior?: string;
  searchTags: string[];
  propSchema: Record<string, PropDef>;
  jsonSchema: Record<string, unknown>;
  metaPath: string;
}
export interface PropDef {
  type: 'string' | 'number' | 'boolean' | 'enum' | 'color' | 'array' | 'object';
  required?: boolean;
  description?: string;
  options?: string[];
  min?: number;
  max?: number;
  [key: string]: unknown;
}
export interface CompiledRegistry {
  version: '1.0.0';
  generatedAt: string;
  total: number;
  entries: CompiledEntry[];
  byCategory: Record<string, CompiledEntry[]>;
  byIntent: Record<string, CompiledEntry[]>;
  /** The page types of a theme and the categories of blocks each holds: the one rule (E09-T01). */
  byPageType: Record<string, readonly string[]>;
}
export const registry: CompiledRegistry = ${JSON.stringify(registry, null, 2)} as const;
`;
  writeFileSync(join(DIST_DIR, 'registry.d.ts'), dts);

  console.log(
    `[build-registry] compiled ${entries.length} component(s) across ${Object.keys(byCategory).length} categor(ies)`,
  );
  if (completedProps > 0) {
    console.log(`[build-registry] completed ${completedProps} prop(s) from the blocks, in ${completedBlocks} meta(s) that did not declare them`);
  }
  console.log(`[build-registry] declared by a meta and on no block: ${unreadProps} (a data prop the block reads from its page, or a name the block no longer has)`);
}

main().catch((err) => {
  console.error('[build-registry] Fatal:', err);
  process.exit(1);
});
