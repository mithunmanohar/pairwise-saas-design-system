// Generated from design-system/tokens.json by scripts/build-tokens.mjs. Do not edit.
export const themes = ["light", "dark"];
export const densities = ["compact", "comfortable"];
export const color = {
    "surface": {
        "light": "#eff5f9",
        "dark": "#0a1216"
    },
    "surface-raised": {
        "light": "#ffffff",
        "dark": "#10191d"
    },
    "surface-sunken": {
        "light": "#eaf1f5",
        "dark": "#0d1519"
    },
    "surface-hover": {
        "light": "#e7eef2",
        "dark": "#192329"
    },
    "surface-selected": {
        "light": "#dfe8ed",
        "dark": "#212d34"
    },
    "surface-overlay": {
        "light": "#ffffff",
        "dark": "#152025"
    },
    "border": {
        "light": "#dae3e8",
        "dark": "#243036"
    },
    "border-strong": {
        "light": "#828a94",
        "dark": "#6f7782"
    },
    "ink": {
        "light": "#15171a",
        "dark": "#eceef0"
    },
    "ink-muted": {
        "light": "#5a616b",
        "dark": "#a0a7b1"
    },
    "ink-disabled": {
        "light": "#9aa1aa",
        "dark": "#5b626b"
    },
    "ink-inverse": {
        "light": "#ffffff",
        "dark": "#141619"
    },
    "focus-ring": {
        "light": "#006293",
        "dark": "#79c9f2"
    },
    "accent": {
        "light": "#006596",
        "dark": "#66bde8"
    },
    "accent-hover": {
        "light": "#005384",
        "dark": "#85cff5"
    },
    "on-accent": {
        "light": "#ffffff",
        "dark": "#0d181e"
    },
    "accent-ink": {
        "light": "#006293",
        "dark": "#79c9f2"
    },
    "accent-surface": {
        "light": "#def4ff",
        "dark": "#153748"
    },
    "accent-surface-hover": {
        "light": "#cdecfc",
        "dark": "#1b4255"
    },
    "nav-brand": {
        "light": "#00395e",
        "dark": "#002536"
    },
    "nav-brand-hover": {
        "light": "#00476c",
        "dark": "#033246"
    },
    "nav-brand-selected": {
        "light": "#005881",
        "dark": "#0f4359"
    },
    "nav-brand-ink": {
        "light": "#f6fbfd",
        "dark": "#f1f6f8"
    },
    "nav-brand-ink-muted": {
        "light": "#bdd5e3",
        "dark": "#bbced9"
    },
    "nav-brand-border": {
        "light": "#125470",
        "dark": "#1d3c4b"
    },
    "scrim": {
        "light": "rgba(14, 16, 18, 0.44)",
        "dark": "rgba(0, 0, 0, 0.62)"
    },
    "status-critical": {
        "light": "#b42318",
        "dark": "#ff7a6b"
    },
    "status-critical-surface": {
        "light": "#fdecea",
        "dark": "#3a1d1a"
    },
    "status-warning": {
        "light": "#8a5300",
        "dark": "#f7b955"
    },
    "status-warning-surface": {
        "light": "#fdf3e1",
        "dark": "#33270f"
    },
    "status-healthy": {
        "light": "#0b6e69",
        "dark": "#4fd1c1"
    },
    "status-healthy-surface": {
        "light": "#e3f4f2",
        "dark": "#0f2e2b"
    },
    "status-unknown": {
        "light": "#5b6470",
        "dark": "#a3acb8"
    },
    "status-unknown-surface": {
        "light": "#eef0f3",
        "dark": "#222831"
    },
    "status-info": {
        "light": "#3c4654",
        "dark": "#c3cad3"
    },
    "status-info-surface": {
        "light": "#eceef1",
        "dark": "#20252b"
    },
    "assistant": {
        "light": "#006293",
        "dark": "#79c9f2"
    },
    "assistant-surface": {
        "light": "#def4ff",
        "dark": "#153748"
    },
    "assistant-surface-hover": {
        "light": "#cdecfc",
        "dark": "#1b4255"
    },
    "chart-1": {
        "light": "#2a62c9",
        "dark": "#4d8ae6"
    },
    "chart-2": {
        "light": "#b23a78",
        "dark": "#c95791"
    },
    "chart-3": {
        "light": "#6b7a12",
        "dark": "#8a9a20"
    },
    "chart-4": {
        "light": "#5d1b6a",
        "dark": "#cea2d7"
    },
    "chart-5": {
        "light": "#225924",
        "dark": "#57db5d"
    },
    "chart-other": {
        "light": "#9aa1aa",
        "dark": "#6b727c"
    },
    "chart-grid": {
        "light": "#e6e8eb",
        "dark": "#23272b"
    }
};
export const space = {
    "space-1": "4px",
    "space-2": "8px",
    "space-3": "12px",
    "space-4": "16px",
    "space-6": "24px",
    "space-5": "20px",
    "space-8": "32px",
    "space-12": "48px"
};
export const radius = {
    "radius-0": "0px",
    "radius-sm": "4px",
    "radius-md": "6px"
};
export const size = {
    "row-compact": "32px",
    "row-comfortable": "40px",
    "control-compact": "32px",
    "control-comfortable": "36px",
    "topbar-height": "52px",
    "rail-expanded": "232px",
    "rail-collapsed": "56px",
    "drawer-width": "520px",
    "explorer-width": "320px",
    "assistant-width": "400px"
};
/** Durations and easings. prefers-reduced-motion sets every duration to 0 ms in tokens.css. */
export const motion = {
    "duration-fast": "120ms",
    "duration-base": "160ms",
    "duration-slow": "220ms",
    "duration-spin": "800ms",
    "duration-pulse": "1400ms",
    "ease-standard": "cubic-bezier(0.2, 0, 0, 1)",
    "ease-exit": "cubic-bezier(0.4, 0, 1, 1)"
};
/** Stacking order (z-index) for floating layers. */
export const layer = {
    "z-sticky": "1",
    "z-raised": "2",
    "z-chart-tip": "5",
    "z-overlay": "60",
    "z-popover": "70",
    "z-toast": "80",
    "z-tooltip": "90"
};
/** Font presets for data-font on <html> (the app default, or a person's own choice). The first is the default. */
export const fonts = [
    {
        "id": "atkinson",
        "label": "Atkinson Hyperlegible",
        "usage": "Default. Drawn for legibility: distinct letterforms (I l 1, O 0) help low-vision readers and dense data."
    },
    {
        "id": "inter",
        "label": "Inter",
        "usage": "A neutral, compact interface face; fits more text per line. Paired with IBM Plex Mono for identifiers."
    },
    {
        "id": "plex",
        "label": "IBM Plex",
        "usage": "A technical, slightly condensed face with a matching mono."
    },
    {
        "id": "system",
        "label": "System font",
        "usage": "The device's own interface font (San Francisco, Segoe UI, Roboto). Nothing to download."
    }
];
/** Accent presets for data-accent on <html>. The first is the default (the colour tokens above); swatch is each preset's
 * accent fill, for a picker. */
export const accents = [
    {
        "id": "ocean",
        "label": "Ocean",
        "usage": "Default. A deep blue-cyan: calm, clearly interactive, and far from every status hue.",
        "swatch": {
            "light": "#006596",
            "dark": "#66bde8"
        }
    },
    {
        "id": "steel",
        "label": "Steel",
        "usage": "A muted slate blue for apps that want colour without saturation.",
        "swatch": {
            "light": "#3a5e80",
            "dark": "#96b5d4"
        }
    },
    {
        "id": "aubergine",
        "label": "Aubergine",
        "usage": "A deep violet that reads as a brand colour, not a link.",
        "swatch": {
            "light": "#744582",
            "dark": "#c9a0d6"
        }
    },
    {
        "id": "plum",
        "label": "Plum",
        "usage": "A warm red-violet, distinct from critical red.",
        "swatch": {
            "light": "#823d75",
            "dark": "#d89ac9"
        }
    },
    {
        "id": "graphite",
        "label": "Graphite",
        "usage": "No hue: ink-on-paper chrome, the Pairwise look before 2.3.",
        "swatch": {
            "light": "#15171a",
            "dark": "#eceef0"
        }
    }
];
/** CSS custom-property reference for a token, e.g. cssVar("chart-1") → "var(--chart-1)". */
export const cssVar = (name) => `var(--${name})`;
//# sourceMappingURL=tokens.js.map