#!/usr/bin/env node
// tokens.json → dist/tokens.css (themes × densities) + src/tokens.ts (typed names and values).
// tokens.json lives in design-system/ and is the single source of truth.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG = join(HERE, "..");
export const TOKENS_PATH = join(PKG, "..", "..", "design-system", "tokens.json");

export function loadTokens(path = TOKENS_PATH) {
  return JSON.parse(readFileSync(path, "utf8"));
}

const themeValue = (v, theme, fallback) => (typeof v === "string" ? v : v[theme] ?? v[fallback]);
// A colour token is a value per theme, or an alias of another token ({ alias: "accent-ink" }): CSS refers to the
// target (so it follows data-accent), TS gets the target's values.
const colorValue = (t, c, theme, fallback) => (c.alias ? colorValue(t, t.color.tokens.find((x) => x.name === c.alias), theme, fallback) : themeValue(c.value, theme, fallback));
const colorDecl = (t, c, theme, fallback) => `  --${c.name}: ${c.alias ? `var(--${c.alias})` : themeValue(c.value, theme, fallback)};`;
const aliasDecls = (t) => t.color.tokens.filter((c) => c.alias).map((c) => `  --${c.name}: var(--${c.alias});`);
/** A preset's values: its own, or (for the default, the first) the colour tokens it covers. */
export const presetValue = (t, p, name, theme) => (p.values?.[name] ?? t.color.tokens.find((x) => x.name === name).value)[theme];

export function buildCss(t) {
  const themes = t.color.themes.map((x) => x.id);
  const out = ["/* Pairwise tokens. Generated from design-system/tokens.json. Do not edit. */"];
  themes.forEach((th, i) => {
    const sel = i === 0 ? `:root, [data-theme="${th}"]` : `[data-theme="${th}"]`;
    const lines = [
      ...t.color.tokens.map((c) => colorDecl(t, c, th, themes[0])),
      ...(t.shadow?.tokens ?? []).map((s) => `  --${s.name}: ${themeValue(s.value, th, themes[0])};`),
      `  color-scheme: ${th === "dark" ? "dark" : "light"};`,
    ];
    out.push(`${sel} {\n${lines.join("\n")}\n}`);
  });
  const root = [];
  for (const fam of ["spacing", "radius", "size", "motion", "layer"]) root.push(...(t[fam]?.tokens ?? []).map((x) => `  --${x.name}: ${x.value};`));
  root.push(...Object.entries(t.type.families).map(([k, v]) => `  --font-${k}: ${v};`));
  // Type: three weights, and each style as variables, so component CSS uses the scale instead of copying numbers.
  for (const [k, v] of Object.entries(t.type.weights ?? {})) if (typeof v === "number") root.push(`  --weight-${k}: ${v};`);
  for (const g of t.type.groups) for (const s of g.styles) {
    root.push(`  --text-${s.name}-size: ${s.fontSize}; --text-${s.name}-line: ${s.lineHeight}; --text-${s.name}-weight: ${s.fontWeight}; --text-${s.name}-tracking: ${s.letterSpacing ?? "0em"};`);
  }
  out.push(`:root {\n${root.join("\n")}\n}`);
  // Reduced motion: every duration becomes 0 ms, so transitions and enter/exit animations end immediately.
  const durations = (t.motion?.tokens ?? []).filter((x) => x.name.startsWith("duration-"));
  if (durations.length) out.push(`@media (prefers-reduced-motion: reduce) {\n  :root { ${durations.map((x) => `--${x.name}: 0ms;`).join(" ")} }\n}`);
  // Font presets: data-font on <html> sets the app's font; on any element it scopes a preset to that subtree (a font
  // picker can show each option in its own face). The default needs no attribute.
  for (const f of t.type.fontPresets ?? []) out.push(`[data-font="${f.id}"] { --font-sans: ${f.sans}; --font-mono: ${f.mono}; }`);
  if (t.type.fontPresets?.length) out.push(`[data-font] { font-family: var(--font-sans); }`);
  // Accent presets: data-accent on <html> swaps the accent, the tinted neutrals and the branded nav as one set; on any
  // element it scopes a preset to that subtree. Each preset covers the same tokens, so the last match wins cleanly.
  const presets = t.color.accentPresets ?? [];
  const names = presetTokenNames(t);
  for (const p of presets) {
    const a = `[data-accent="${p.id}"]`;
    const block = (th) => [...names.map((n) => `  --${n}: ${presetValue(t, p, n, th)};`), ...aliasDecls(t)].join("\n");
    out.push(`${a}, ${a} [data-theme="light"], [data-theme="light"] ${a} {\n${block("light")}\n}`);
    out.push(`${a}[data-theme="dark"], ${a} [data-theme="dark"], [data-theme="dark"] ${a} {\n${block("dark")}\n}`);
  }
  // Densities: compact is the default; comfortable swaps only the spacing set used by components.
  // Compact is the :root default only. There is deliberately no [data-density="compact"] selector yet: AppShell stamps
  // data-density="compact" by default, and matching it would override a comfortable page (a visible change pending approval).
  out.push(`:root { --pw-row: var(--row-compact); --pw-ctl: var(--control-compact); --pw-cell-x: var(--space-3); }`);
  out.push(`[data-density="comfortable"] { --pw-row: var(--row-comfortable); --pw-ctl: var(--control-comfortable); --pw-cell-x: var(--space-4); }`);
  for (const g of t.type.groups) for (const s of g.styles) {
    const fam = s.family ?? g.family;
    const v = (k) => `var(--text-${s.name}-${k})`;
    out.push(`.pw-${s.name} { font-family: var(--font-${fam}); font-size: ${v("size")}; line-height: ${v("line")}; font-weight: ${v("weight")}; letter-spacing: ${v("tracking")}; }`);
  }
  return out.join("\n") + "\n";
}

/** The colour tokens a preset sets: every key of the presets' own values (they all cover the same set). */
export const presetTokenNames = (t) => [...new Set((t.color.accentPresets ?? []).flatMap((p) => Object.keys(p.values ?? {})))];

export function buildTs(t) {
  const themes = t.color.themes.map((x) => x.id);
  const colors = Object.fromEntries(t.color.tokens.map((c) => [c.name, Object.fromEntries(themes.map((th) => [th, colorValue(t, c, th, themes[0])]))]));
  const accents = (t.color.accentPresets ?? []).map((p) => ({ id: p.id, label: p.label, usage: p.usage, swatch: Object.fromEntries(themes.map((th) => [th, presetValue(t, p, "accent", th)])) }));
  const flat = (fam) => Object.fromEntries((t[fam]?.tokens ?? []).map((x) => [x.name, x.value]));
  const q = (o) => JSON.stringify(o, null, 2);
  return `// Generated from design-system/tokens.json by scripts/build-tokens.mjs. Do not edit.
export const themes = ${JSON.stringify(themes)} as const;
export type Theme = (typeof themes)[number];
export const densities = ["compact", "comfortable"] as const;
export type Density = (typeof densities)[number];
export const color = ${q(colors)} as const;
export type ColorToken = keyof typeof color;
export const space = ${q(flat("spacing"))} as const;
export type SpaceToken = keyof typeof space;
export const radius = ${q(flat("radius"))} as const;
export type RadiusToken = keyof typeof radius;
export const size = ${q(flat("size"))} as const;
export type SizeToken = keyof typeof size;
/** Durations and easings. prefers-reduced-motion sets every duration to 0 ms in tokens.css. */
export const motion = ${q(flat("motion"))} as const;
export type MotionToken = keyof typeof motion;
/** Stacking order (z-index) for floating layers. */
export const layer = ${q(flat("layer"))} as const;
export type LayerToken = keyof typeof layer;
/** Font presets for data-font on <html> (the app default, or a person's own choice). The first is the default. */
export const fonts = ${q((t.type.fontPresets ?? []).map((f) => ({ id: f.id, label: f.label, usage: f.usage })))} as const;
export type FontPreset = (typeof fonts)[number]["id"];
/** Accent presets for data-accent on <html>. The first is the default (the colour tokens above); swatch is each preset's
 * accent fill, for a picker. */
export const accents = ${q(accents)} as const;
export type AccentPreset = (typeof accents)[number]["id"];
/** CSS custom-property reference for a token, e.g. cssVar("chart-1") → "var(--chart-1)". */
export const cssVar = (name: ColorToken | SpaceToken | RadiusToken | SizeToken | MotionToken | LayerToken): string => \`var(--\${name})\`;
`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const t = loadTokens();
  mkdirSync(join(PKG, "dist"), { recursive: true });
  writeFileSync(join(PKG, "dist", "tokens.css"), buildCss(t));
  writeFileSync(join(PKG, "src", "tokens.ts"), buildTs(t));
  console.log(`tokens: ${t.color.tokens.length} colours × ${t.color.themes.length} themes`);
}
