import { test } from "node:test";
import assert from "node:assert/strict";
import { loadTokens, buildCss, buildTs, presetValue } from "../scripts/build-tokens.mjs";
import { PRESET_TOKENS, PRESET_CHECKS, presetValues } from "../scripts/accent-presets.mjs";
import { apca, contrast, deltaE2000, simulate, toOklch, worstAdjacentDeltaE } from "../scripts/color.mjs";

const t = loadTokens();
const themes = t.color.themes.map((x) => x.id);
const val = (name, th) => { const c = t.color.tokens.find((x) => x.name === name); assert.ok(c, `missing token ${name}`); if (c.alias) return val(c.alias, th); return typeof c.value === "string" ? c.value : c.value[th]; };
const presets = t.color.accentPresets;
const SURFACES = ["surface", "surface-raised", "surface-sunken", "surface-overlay"];
const VISIONS = ["normal", "protan", "deutan", "tritan"];
const categorical = t.color.tokens.map((c) => c.name).filter((n) => /^chart-\d+$/.test(n));

test("generated CSS has every colour in every theme, plus both densities", () => {
  const css = buildCss(t);
  for (const th of themes) assert.match(css, new RegExp(`\\[data-theme="${th}"\\]`));
  const blocks = css.split("\n}\n").slice(0, themes.length);
  for (const c of t.color.tokens) for (const b of blocks) assert.equal(b.split(`--${c.name}:`).length - 1, 1, c.name);
  for (const c of t.color.tokens.filter((x) => x.alias)) assert.ok(css.includes(`--${c.name}: var(--${c.alias});`), c.name);
  assert.match(css, /\[data-density="comfortable"\]/);
  assert.doesNotMatch(css, /undefined/);
});

test("font presets: the first is the default, each emits a data-font rule and ships its files", () => {
  const presets = t.type.fontPresets;
  assert.ok(presets.length >= 2);
  assert.equal(presets[0].sans, t.type.families.sans, "the first preset is the default families");
  assert.equal(presets[0].mono, t.type.families.mono);
  const css = buildCss(t), ts = buildTs(t);
  for (const f of presets) {
    assert.match(css, new RegExp(`\\[data-font="${f.id}"\\] \\{ --font-sans: .+; --font-mono: .+; \\}`), f.id);
    assert.ok(ts.includes(`"id": "${f.id}"`), f.id);
    for (const file of f.files) assert.match(file, /^@fontsource\/[a-z-]+\/\d00\.css$/, file);
    // Every weight the type scale uses ships for the sans, so medium never silently falls back to regular.
    if (f.files.length) for (const w of Object.values(t.type.weights).filter((x) => typeof x === "number")) assert.ok(f.files.some((x) => x.endsWith(`/${w}.css`) && !/mono/.test(x)), `${f.id} ships sans ${w}`);
  }
  assert.match(ts, /export type FontPreset = /);
});

test("motion and layer tokens are generated, and reduced motion zeroes every duration", () => {
  const css = buildCss(t), ts = buildTs(t);
  for (const fam of ["motion", "layer"]) {
    assert.ok(t[fam].tokens.length, fam);
    for (const x of t[fam].tokens) { assert.match(css, new RegExp(`--${x.name}: ${x.value.replace(/[()]/g, "\\$&")};`), x.name); assert.ok(ts.includes(`"${x.name}"`), x.name); }
  }
  const reduced = css.match(/@media \(prefers-reduced-motion: reduce\) \{[^}]*\}/);
  assert.ok(reduced, "reduced-motion block");
  for (const x of t.motion.tokens.filter((x) => x.name.startsWith("duration-"))) assert.ok(reduced[0].includes(`--${x.name}: 0ms;`), x.name);
  // Layers keep the documented order: sticky < raised < chart tip < overlay < popover < toast < tooltip.
  const z = t.layer.tokens.map((x) => Number(x.value));
  assert.deepEqual([...z].sort((a, b) => a - b), z, "layer tokens are listed in stacking order");
});

test("generated TS exports typed token names", () => {
  const ts = buildTs(t);
  for (const c of t.color.tokens) assert.ok(ts.includes(`"${c.name}"`), c.name);
  assert.match(ts, /export type ColorToken = keyof typeof color;/);
});

test("accent presets: the first is the default, each covers the same tokens and emits a data-accent rule per theme", () => {
  assert.equal(presets[0].id, "ocean");
  assert.equal(presets[0].values, undefined, "the default's values are the colour tokens themselves");
  const css = buildCss(t), ts = buildTs(t);
  for (const p of presets) {
    if (p.values) assert.deepEqual(Object.keys(p.values).sort(), [...PRESET_TOKENS].sort(), p.id);
    // A preset with a hue is exactly what the generator makes of it, so its values can't drift by hand.
    if (p.hue != null && p !== presets[0]) assert.deepEqual(p.values, presetValues(p.hue, p.chroma), p.id);
    if (p === presets[0]) for (const n of PRESET_TOKENS) assert.deepEqual(t.color.tokens.find((x) => x.name === n).value, presetValues(p.hue, p.chroma)[n], n);
    assert.match(css, new RegExp(`\\[data-accent="${p.id}"\\], `), p.id);
    assert.match(css, new RegExp(`\\[data-accent="${p.id}"\\]\\[data-theme="dark"\\]`), p.id);
    assert.ok(ts.includes(`"id": "${p.id}"`), p.id);
  }
  assert.match(ts, /export type AccentPreset = /);
});

test("contrast helper matches the WCAG reference values", () => {
  assert.equal(contrast("#000000", "#ffffff").toFixed(2), "21.00");
  assert.equal(contrast("#777777", "#ffffff").toFixed(2), "4.48");
});

test("APCA helper matches the SAPC reference values", () => {
  assert.equal(Math.round(apca("#000000", "#ffffff") * 10) / 10, 106.0);
  assert.equal(Math.round(apca("#ffffff", "#000000") * 10) / 10, 107.9);
  assert.equal(Math.round(apca("#888888", "#ffffff") * 10) / 10, 63.1);
  assert.equal(apca("#777777", "#777777"), 0);
});

test("OKLCH conversion: white is L 1, C 0", () => {
  const [l, c] = toOklch("#ffffff");
  assert.ok(Math.abs(l - 1) < 1e-3 && c < 1e-3);
});

test("type scale: every style uses a scale weight, and tracking is set on each", () => {
  const weights = Object.values(t.type.weights).filter((x) => typeof x === "number");
  for (const g of t.type.groups) for (const st of g.styles) {
    assert.ok(weights.includes(st.fontWeight), `${st.name} weight ${st.fontWeight}`);
    assert.ok(typeof st.letterSpacing === "string", `${st.name} letterSpacing`);
  }
  const css = buildCss(t);
  for (const w of ["regular", "medium", "semibold"]) assert.match(css, new RegExp(`--weight-${w}: \\d00;`));
  assert.match(css, /--text-body-size: 14px;/);
});

test("CIEDE2000 is zero for identical colours and symmetric", () => {
    assert.equal(deltaE2000("#336699", "#336699"), 0);
  assert.equal(deltaE2000("#336699", "#993366").toFixed(6), deltaE2000("#993366", "#336699").toFixed(6));
});

test("CVD simulation is the identity for normal vision and changes reds for protanopia", () => {
  assert.equal(simulate("#b42318", "normal"), "#b42318");
  assert.notEqual(simulate("#b42318", "protan"), "#b42318");
});

for (const th of themes) {
  test(`text tokens reach 4.8:1 on every surface (${th})`, () => {
    for (const s of SURFACES) for (const ink of ["ink", "ink-muted", "status-critical", "status-warning"]) {
      const r = contrast(val(ink, th), val(s, th));
      assert.ok(r >= 4.8, `${ink} on ${s} (${th}) = ${r.toFixed(2)}`);
    }
  });

  // APCA (DECISIONS #33): the WCAG ratio above is the floor; these keep the hierarchy even in both themes and across presets.
  test(`text tiers keep their APCA levels on every surface and preset (${th})`, () => {
    // Dark ink has a ceiling as well as a floor: pure white on a near-black page glares (APCA's dark-mode guidance).
    const [inkMin, inkMax] = th === "dark" ? [84, 90] : [90, 110];
    // Status hues stay saturated so attention is obvious; vivid red can't be as light as amber, so its floor is lower.
    const floor = { "ink-muted": th === "dark" ? 62 : 70, "ink-disabled": 28, "accent-ink": 60,
      "status-critical": 50, "status-warning": 60, "status-healthy": 60, "status-unknown": 60 };
    for (const p of presets) for (const s of SURFACES) {
      const lc = (n) => apca(presetValue(t, p, n, th), presetValue(t, p, s, th));
      assert.ok(lc("ink") >= inkMin && lc("ink") <= inkMax, `${p.id}: ink on ${s} (${th}) = Lc ${lc("ink").toFixed(1)}, want ${inkMin}–${inkMax}`);
      for (const [n, min] of Object.entries(floor)) assert.ok(lc(n) >= min, `${p.id}: ${n} on ${s} (${th}) = Lc ${lc(n).toFixed(1)}`);
      assert.ok(lc("ink-disabled") < lc("ink-muted") - 20, `${p.id}: disabled reads as disabled on ${s} (${th})`);
      assert.ok(lc("ink") - lc("ink-muted") <= 35, `${p.id}: ink to ink-muted gap on ${s} (${th}) = ${(lc("ink") - lc("ink-muted")).toFixed(1)}`);
    }
  });

  test(`status pills: text on its tint, and the solid critical pill, reach 4.8:1 (${th})`, () => {
    for (const n of ["critical", "warning"]) {
      const r = contrast(val(`status-${n}`, th), val(`status-${n}-surface`, th));
      assert.ok(r >= 4.8, `status-${n} on its surface (${th}) = ${r.toFixed(2)}`);
      const ink = contrast(val("ink", th), val(`status-${n}-surface`, th));
      assert.ok(ink >= 4.8, `ink on status-${n}-surface (${th}) = ${ink.toFixed(2)}`);
    }
    const solid = contrast(val("ink-inverse", th), val("status-critical", th));
    assert.ok(solid >= 4.8, `ink-inverse on status-critical (${th}) = ${solid.toFixed(2)}`);
  });

  test(`every accent preset meets the contrast floors: text 4.8:1, non-text 3:1 (${th})`, () => {
    for (const p of presets) for (const [a, b, min] of PRESET_CHECKS) {
      const r = contrast(presetValue(t, p, a, th), presetValue(t, p, b, th));
      assert.ok(r >= min, `${p.id}: ${a} on ${b} (${th}) = ${r.toFixed(2)}`);
    }
  });

  test(`every accent preset stays clear of the status colours: ΔE2000 ≥ 20 (${th})`, () => {
    for (const p of presets) for (const a of ["accent", "accent-ink"]) for (const s of ["status-critical", "status-warning", "status-healthy"]) {
      const d = deltaE2000(presetValue(t, p, a, th), val(s, th));
      assert.ok(d >= 20, `${p.id}: ${a} vs ${s} (${th}) = ${d.toFixed(1)}`);
    }
  });

  test(`non-text tokens reach 3:1 on every surface (${th})`, () => {
    for (const s of SURFACES) for (const n of ["border-strong", "focus-ring", ...categorical]) {
      const r = contrast(val(n, th), val(s, th));
      assert.ok(r >= 3, `${n} on ${s} (${th}) = ${r.toFixed(2)}`);
    }
  });

  test(`categorical chart colours: worst adjacent ΔE ≥ 11 across colour-vision types (${th})`, () => {
    const seq = [...categorical, "chart-other"].map((n) => val(n, th));
    const w = worstAdjacentDeltaE(seq);
    assert.ok(w.value >= 11, `worst ${w.value.toFixed(1)} between ${w.pair} (${w.vision})`);
  });


}
