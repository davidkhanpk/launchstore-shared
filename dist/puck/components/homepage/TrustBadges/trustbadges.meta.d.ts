export declare const trustBadgesMeta: {
    readonly name: "TrustBadges";
    readonly label: "Trust Badges";
    readonly description: "A row or grid of short statements a store can keep, each with an outline icon, a title, a line of text and an optional link (for example \"Secure checkout\", \"Order tracking\", \"Customer support\"). 13 icons available. Promise nothing the store has not set, such as free shipping or a return period.";
    readonly category: "homepage";
    readonly intent: readonly ["trust", "reassurance", "support", "security"];
    readonly visualRole: "mid-page";
    readonly dataDeps: readonly [];
    readonly copyFields: readonly ["title", "subtitle", "badges[].title", "badges[].description", "badges[].linkText"];
    readonly themeable: readonly ["backgroundColor", "textColor", "badges[].iconColor"];
    readonly a11yRisk: "low";
    readonly a11yNotes: "The icons are outline drawings next to the title, which carries the meaning. A link repeats as text, so it reads without the icon.";
    readonly mobileBehavior: "responsive";
    readonly searchTags: readonly ["trust", "badges", "icons", "shipping", "security", "support", "reassurance"];
    readonly props: {
        readonly title: {
            readonly type: "string";
        };
        readonly subtitle: {
            readonly type: "string";
        };
        readonly layout: {
            readonly type: "enum";
            readonly options: readonly ["horizontal", "grid", "stacked"];
        };
        readonly columns: {
            readonly type: "enum";
            readonly options: readonly ["2", "3", "4", "5"];
        };
        readonly alignment: {
            readonly type: "enum";
            readonly options: readonly ["left", "center", "right"];
        };
        readonly badges: {
            readonly type: "array";
        };
        readonly backgroundColor: {
            readonly type: "string";
        };
        readonly textColor: {
            readonly type: "string";
        };
        readonly spacing: {
            readonly type: "enum";
            readonly options: readonly ["compact", "normal", "spacious"];
        };
        readonly showBorder: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly borderRadius: {
            readonly type: "enum";
            readonly options: readonly ["none", "sm", "md", "lg"];
        };
    };
};
export type TrustBadgesMeta = typeof trustBadgesMeta;
//# sourceMappingURL=trustbadges.meta.d.ts.map