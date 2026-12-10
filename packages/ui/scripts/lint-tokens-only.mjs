#!/usr/bin/env node
// Component CSS must use tokens, never raw colour values. Fails on hex, rgb(), hsl() or named colours
// outside tokens.css, on a z-index that isn't a layer token, and on a transition or animation duration that isn't a
// motion token, and on a font size or weight that isn't a type token (DECISIONS #33). Raw px lengths are reported (not failed) until they are moved to spacing tokens.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const PKG = join(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(join(PKG, "src", "styles.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const NAMED = /:\s*[^;]*\b(red|blue|green|black|white|gray|grey|orange|purple|yellow)\b/gi;
const colours = [...css.matchAll(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/gi)].map((m) => m[0]).concat([...css.matchAll(NAMED)].map((m) => m[1]));
const px = (css.replace(/var\([^)]*\)/g, "").match(/\b\d+(\.\d+)?px\b/g) || []).length;
if (px) console.log(`note: ${px} raw px lengths remain in styles.css (allowed for now)`);
const zRaw = [...css.matchAll(/z-index:\s*(-?\d+)/g)].map((m) => m[0]);
const timed = [...css.matchAll(/(?:transition|animation)(?:-duration)?:([^;}]*)/g)].map((m) => m[1].replace(/var\([^)]*\)/g, ""))
  .filter((v) => /(^|[\s,])\d*\.?\d+m?s\b/.test(v));
// Type: sizes are var(--text-…), relative (em, %), inherit or a calc on a var; weights are var(--weight-…) or var(--text-…-weight).
// The avatar's own size variable (--pw-av-font) is the one exception: initials scale with the circle.
const sizeBad = [...css.matchAll(/font-size:\s*([^;}]+)/g)].map((m) => m[1].trim())
  .filter((v) => !/^(var\(--text-[a-z-]+-size\)|calc\(var\(--text-[a-z-]+-size\)[^;]*\)|[\d.]+em|[\d.]+%|inherit|var\(--pw-av-font\))$/.test(v));
const shortBad = [...css.matchAll(/(?<![-\w])font:\s*([^;}]+)/g)].map((m) => m[1].trim())
  .filter((v) => v !== "inherit" && /\b\d+(\.\d+)?px\b|(^|\s)[1-9]00\b/.test(v.replace(/var\([^)]*\)/g, "").replace(/\/\S+/g, "")));
const weightBad = [...css.matchAll(/font-weight:\s*([^;}]+)/g)].map((m) => m[1].trim())
  .filter((v) => !/^var\(--(weight-(regular|medium|semibold)|text-[a-z-]+-weight)\)$/.test(v));
let failed = false;
const typeBad = [...sizeBad, ...shortBad, ...weightBad];
if (typeBad.length) { console.error(`${typeBad.length} font size/weight value(s) in styles.css that aren't type tokens: ${[...new Set(typeBad)].join(" | ")}`); failed = true; }
if (zRaw.length) { console.error(`${zRaw.length} raw z-index value(s) in styles.css (use var(--z-…)): ${[...new Set(zRaw)].join(", ")}`); failed = true; }
if (timed.length) { console.error(`${timed.length} raw duration(s) in styles.css (use var(--duration-…)): ${[...new Set(timed.map((t) => t.trim()))].join(" | ")}`); failed = true; }
if (colours.length) { console.error(`${colours.length} raw colour value(s) in styles.css: ${[...new Set(colours)].join(", ")}`); process.exit(1); }
if (failed) process.exit(1);
console.log("lint: tokens-only colours, type, layers and durations OK");
