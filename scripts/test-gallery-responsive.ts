/**
 * Gallery responsiveness smoke test (SSR render, oversized images).
 *
 * Renders the swiper ImageGallery + the product-image-gallery trio with
 * deliberately oversized images (4000x4000 portrait, 5000x1500 panoramic)
 * and asserts the structural invariants that prevent the historic
 * "infinite image size" failure:
 *   1. every main slide wraps its img in an aspect-ratio box (aspect-* + overflow-hidden)
 *   2. imgs are w-full h-full object-cover/contain (never natural-size `width/height: auto`)
 *   3. no fixed-px inline heights remain on containers/slides
 *   4. height fields (maxHeight/mobileHeight) are gone from the field configs
 *   5. the matchMedia thumbnail-collapse is wired in the swiper gallery
 *
 * Run via esbuild (CSS imports shimmed to empty):
 *   npx esbuild scripts/test-gallery-responsive.ts --bundle --platform=node --format=cjs --loader:.css=empty --outfile=node_modules/.tmp/gallery-test.cjs && node node_modules/.tmp/gallery-test.cjs
 */
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ImageGallery } from '../src/puck/components/swiper/ImageGallery/ImageGallery';
import { ImageGalleryMinimal } from '../src/puck/components/product-image-gallery/ImageGalleryMinimal';
import { ImageGalleryZoom } from '../src/puck/components/product-image-gallery/ImageGalleryZoom';
import { ImageGalleryFullscreen } from '../src/puck/components/product-image-gallery/ImageGalleryFullscreen';

const BIG_IMAGES = [
  { url: 'https://example.com/huge-portrait.jpg', alt: '4000x4000' },
  { url: 'https://example.com/panoramic.jpg', alt: '5000x1500' },
  { url: 'https://example.com/huge-portrait-2.jpg', alt: '4000x4000' },
];

const cases: Array<[string, any, any]> = [
  ['swiper/ImageGallery (bottom thumbs)', ImageGallery, { ...ImageGallery.defaultProps, images: BIG_IMAGES }],
  ['swiper/ImageGallery (left rail)', ImageGallery, { ...ImageGallery.defaultProps, thumbnailPosition: 'left', images: BIG_IMAGES }],
  ['swiper/ImageGallery (portrait ratio)', ImageGallery, { ...ImageGallery.defaultProps, mainImageAspectRatio: 'portrait', images: BIG_IMAGES }],
  ['ImageGalleryMinimal', ImageGalleryMinimal, { ...ImageGalleryMinimal.defaultProps, images: BIG_IMAGES }],
  ['ImageGalleryMinimal (contain)', ImageGalleryMinimal, { ...ImageGalleryMinimal.defaultProps, imageFit: 'contain', images: BIG_IMAGES }],
  ['ImageGalleryZoom', ImageGalleryZoom, { ...ImageGalleryZoom.defaultProps, images: BIG_IMAGES }],
  ['ImageGalleryFullscreen (bottom)', ImageGalleryFullscreen, { ...ImageGalleryFullscreen.defaultProps, images: BIG_IMAGES }],
  ['ImageGalleryFullscreen (right rail)', ImageGalleryFullscreen, { ...ImageGalleryFullscreen.defaultProps, thumbnailPosition: 'right', images: BIG_IMAGES }],
];

let failures = 0;
for (const [name, comp, props] of cases) {
  const html = renderToStaticMarkup(React.createElement(comp.render, props));
  const checks: Array<[string, boolean]> = [
    ['aspect-ratio box on slides', /aspect-(square|\[3\/4\]|\[4\/3\]|\[16\/9\])/i.test(html)],
    ['main imgs bounded (w-full h-full + object-fit)', /class="[^"]*w-full h-full[^"]*object-(cover|contain)/i.test(html)],
    ['no natural-size imgs', !/style="[^"]*width:auto[^"]*"/i.test(html) && !/style="[^"]*height:auto[^"]*"/i.test(html)],
    ['no fixed px heights', !/height:\s*\d+px/i.test(html)],
    ['overflow guard on ratio boxes', /class="[^"]*overflow-hidden/i.test(html)],
  ];
  const failed = checks.filter(([, ok]) => !ok);
  if (failed.length) {
    failures++;
    console.log(`FAIL ${name}: ${failed.map(([c]) => c).join('; ')}`);
  } else {
    console.log(`PASS ${name}`);
  }
}

// Height-prop removal: field configs must no longer expose maxHeight/mobileHeight.
// (autoHeight is a real Swiper toggle wired into rendering — not a px height.)
for (const comp of [ImageGallery, ImageGalleryMinimal, ImageGalleryZoom, ImageGalleryFullscreen]) {
  const fields = Object.keys((comp as any).fields || {});
  const heightFields = fields.filter((f) => /^maxHeight$|^mobileHeight$/i.test(f));
  if (heightFields.length) {
    failures++;
    console.log(`FAIL ${comp.label}: height fields still exposed (${heightFields.join(', ')})`);
  } else {
    console.log(`PASS ${comp.label}: no height fields`);
  }
}

// matchMedia guard: swiper gallery + fullscreen gallery reference the 767px collapse.
const read = (p: string) => {
  try { return require('fs').readFileSync(require('path').resolve(process.cwd(), p), 'utf8'); } catch { return ''; }
};
const gallerySrc = read('src/puck/components/swiper/ImageGallery/ImageGallery.tsx');
const fullscreenSrc = read('src/puck/components/product-image-gallery/ImageGalleryFullscreen.tsx');
for (const [name, src] of [['swiper/ImageGallery', gallerySrc], ['ImageGalleryFullscreen', fullscreenSrc]] as const) {
  if (!/max-width:\s*767px/.test(src)) {
    failures++;
    console.log(`FAIL ${name}: matchMedia collapse missing`);
  } else {
    console.log(`PASS ${name}: matchMedia collapse present`);
  }
}

if (failures) {
  console.log(`\n${failures} failure(s)`);
  process.exit(1);
}
console.log('\nAll gallery responsiveness checks passed.');
