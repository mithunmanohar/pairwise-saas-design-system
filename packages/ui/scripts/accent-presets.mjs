#!/usr/bin/env node
// Accent presets: one OKLCH hue + chroma → every accent, tinted-neutral and branded-nav value, in both themes.
// The presets are listed in tokens.json (color.accentPresets). The first is the default: its values are the colour
// tokens themselves. Every other preset with a hue gets its values here; a preset without a hue (graphite, the
// untinted look) keeps its hand-set values.
//   node scripts/accent-presets.mjs           print each preset's values and contrast checks
//   node scripts/accent-presets.mjs --write   write the values into tokens.json
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { TOKENS_PATH } from "./build-tokens.mjs";
import { oklch, contrast } from "./color.mjs";

/** The tokens a preset sets. Everything else (ink, status, charts) is shared by every preset. */
export const PRESET_TOKENS = [
  "surface", "surface-raised", "surface-sunken", "surface-hover", "surface-selected", "surface-overlay", "border", "focus-ring",
  "accent", "accent-hover", "on-accent", "accent-ink", "accent-surface", "accent-surface-hover",
  "nav-brand", "nav-brand-hover", "nav-brand-selected", "nav-brand-ink", "nav-brand-ink-muted", "nav-brand-border",
];

export function presetValues(h, C) {
  const o = (L, c) => oklch(L, c, h);
  const light = {
    // Neutrals carry a trace of the hue (chroma ≤ 0.012), so the greys sit with the accent instead of against it.
    surface: o(0.968, 0.008), "surface-raised": "#ffffff", "surface-sunken": o(0.955, 0.009), "surface-hover": o(0.945, 0.01),
    "surface-selected": o(0.925, 0.012), "surface-overlay": "#ffffff", border: o(0.91, 0.012),
    accent: o(0.47, C), "accent-hover": o(0.41, C), "on-accent": "#ffffff", "accent-ink": o(0.46, C),
    "accent-surface": o(0.955, C * 0.22), "accent-surface-hover": o(0.925, C * 0.3), "focus-ring": o(0.46, C),
    "nav-brand": o(0.32, C * 0.8), "nav-brand-hover": o(0.37, C * 0.8), "nav-brand-selected": o(0.43, C * 0.85),
    "nav-brand-ink": o(0.985, 0.006), "nav-brand-ink-muted": o(0.86, C * 0.25), "nav-brand-border": o(0.42, C * 0.6),
  };
  const dark = {
    surface: o(0.175, 0.014), "surface-raised": o(0.205, 0.016), "surface-sunken": o(0.19, 0.014), "surface-hover": o(0.25, 0.018),
    "surface-selected": o(0.29, 0.02), "surface-overlay": o(0.235, 0.018), border: o(0.27, 0.018),
    // Dividers are felt, not seen: one notch above the overlay surface. Control edges use border-strong.
    // Dark mode uses a light accent fill with dark text: a saturated mid-tone fill vibrates on a dark page.
    accent: o(0.76, C * 0.8), "accent-hover": o(0.82, C * 0.7), "on-accent": o(0.2, 0.02), "accent-ink": o(0.8, C * 0.75),
    "accent-surface": o(0.32, C * 0.38), "accent-surface-hover": o(0.36, C * 0.42), "focus-ring": o(0.8, C * 0.75),
    "nav-brand": o(0.25, C * 0.4), "nav-brand-hover": o(0.3, C * 0.45), "nav-brand-selected": o(0.36, C * 0.5),
    "nav-brand-ink": o(0.97, 0.006), "nav-brand-ink-muted": o(0.84, C * 0.2), "nav-brand-border": o(0.34, C * 0.35),
  };
  return Object.fromEntries(PRESET_TOKENS.map((n) => [n, { light: light[n], dark: dark[n] }]));
}

/** The pairs every preset must pass: [foreground, background, minimum ratio]. Shared with the unit tests. */
export const PRESET_CHECKS = [
  ...["surface", "surface-raised", "surface-sunken", "surface-overlay", "surface-hover", "surface-selected", "accent-surface"].flatMap((s) => [["ink", s, 4.8], ["ink-muted", s, 4.8], ["accent-ink", s, 4.8]]),
  ["ink", "accent-surface-hover", 4.8], ["accent-ink", "accent-surface-hover", 4.8],
  ["on-accent", "accent", 4.8], ["on-accent", "accent-hover", 4.8],
  ...["surface", "surface-raised", "surface-sunken", "surface-overlay"].flatMap((s) => [["accent", s, 3], ["focus-ring", s, 3], ["border-strong", s, 3]]),
  ...["nav-brand", "nav-brand-hover", "nav-brand-selected"].flatMap((s) => [["nav-brand-ink", s, 4.8], ["nav-brand-ink-muted", s, 4.8]]),
  ["nav-brand-ink", "nav-brand", 3],
];

const ser = (o) => JSON.stringify(o, null, 1).replace(/\[\n\s+((?:"(?:[^"\\]|\\.)*"|-?[\d.]+)(?:,\n\s+(?:"(?:[^"\\]|\\.)*"|-?[\d.]+))*)\n\s+\]/g, (m, inner) => "[" + inner.split(/,\n\s+/).join(", ") + "]") + "\n";

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const t = JSON.parse(readFileSync(TOKENS_PATH, "utf8"));
  const tok = (n) => t.color.tokens.find((x) => x.name === n);
  t.color.accentPresets.forEach((p, i) => {
    const v = p.hue == null ? p.values : presetValues(p.hue, p.chroma);
    if (i === 0) for (const n of PRESET_TOKENS) tok(n).value = v[n];
    else if (p.hue != null) p.values = v;
    const get = (n, th) => (v[n] ?? tok(n).value)[th];
    const fails = [];
    for (const th of ["light", "dark"]) for (const [a, b, min] of PRESET_CHECKS) { const r = contrast(get(a, th), get(b, th)); if (r < min) fails.push(`${a} on ${b} (${th}) ${r.toFixed(2)}`); }
    console.log(p.id.padEnd(10), "accent", v.accent.light, v.accent.dark, "nav", v["nav-brand"].light, v["nav-brand"].dark, fails.length ? "FAIL " + fails.join("; ") : "ok");
  });
  if (process.argv.includes("--write")) { writeFileSync(TOKENS_PATH, ser(t)); console.log("wrote", TOKENS_PATH); }
}
