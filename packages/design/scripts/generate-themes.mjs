// Generates the brand theme stylesheets in src/styles from the ramp specs below.
//
// Skeleton reads its palette from Tailwind `@theme` variables. A theme is a
// `[data-theme='<name>']` block that overrides those variables, so each brand
// is one block of tokens plus its color ramps. Edit the specs here and rerun
// `pnpm --filter @9thbit-llc/sm-urb-design build:themes`; do not hand-edit the CSS.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { contrastRatio, fitChroma, relativeLuminance } from "./contrast.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "..", "src", "styles");

// Shade ladder shared by every family, matching Skeleton's 50-950 convention.
const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const LIGHTNESS = [0.975, 0.935, 0.88, 0.79, 0.67, 0.55, 0.47, 0.4, 0.33, 0.27, 0.2];
// Chroma rises to the peak at 500 and tapers at both ends, so pale and deep shades stay usable.
const CHROMA_PROFILE = [0.12, 0.25, 0.5, 0.75, 0.92, 1, 0.92, 0.82, 0.66, 0.5, 0.34];

// Optional per-family lift. A highlight hue like chartreuse reads as olive at mid-lightness, so it sits lighter.
function ramp(name, { hue, peak, lift = 0 }) {
  return SHADES.map((shade, i) => {
    // The lift fades out toward the dark end, so the deepest shades stay dark enough to carry text.
    const weight = Math.min(1, Math.max(0, (LIGHTNESS[i] - 0.3) / 0.3));
    const l = Math.min(0.99, LIGHTNESS[i] + lift * (1 - LIGHTNESS[i]) * weight);
    const c = fitChroma(l, peak * CHROMA_PROFILE[i], hue);
    return { name, shade, l, c, hue, css: `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${hue})` };
  });
}

// Text on each shade is whichever end of the ramp (50 or 950) measures higher against it.
// Shades that cannot reach 4.5:1 are reported so the palette can be adjusted, not hidden.
const WARNINGS = [];
let currentTheme = "";
function contrast(name, entries) {
  const light = entries.find((e) => e.shade === 50);
  const dark = entries.find((e) => e.shade === 950);
  const lines = [
    `\t--color-${name}-contrast-dark: var(--color-${name}-950);`,
    `\t--color-${name}-contrast-light: var(--color-${name}-50);`,
  ];
  for (const entry of entries) {
    const onLight = contrastRatio(relativeLuminance(dark.l, dark.c, dark.hue), relativeLuminance(entry.l, entry.c, entry.hue));
    const onDark = contrastRatio(relativeLuminance(light.l, light.c, light.hue), relativeLuminance(entry.l, entry.c, entry.hue));
    const useDark = onLight >= onDark;
    const best = Math.max(onLight, onDark);
    if (best < 4.5) WARNINGS.push(`${currentTheme} ${name}-${entry.shade}: best text reaches ${best.toFixed(2)}:1 (needs 4.5)`);
    lines.push(`\t--color-${name}-contrast-${entry.shade}: var(--color-${name}-contrast-${useDark ? "dark" : "light"});`);
  }
  return lines;
}

function family(name, spec) {
  const entries = ramp(name, spec);
  return [`\t/* ${spec.label} */`, ...entries.map((e) => `\t--color-${name}-${e.shade}: ${e.css};`), ...contrast(name, entries)];
}

function themeBlock(theme) {
  currentTheme = theme.id;
  const body = [
    ...family("primary", theme.primary),
    ...family("secondary", theme.secondary),
    ...family("tertiary", theme.tertiary),
    ...family("surface", theme.surface),
    ...family("success", STATUS.success),
    ...family("warning", STATUS.warning),
    ...family("error", STATUS.error),
    "",
    "\t/* Brand accent (used by preset-filled-brand and the wordmark) */",
    "\t--color-brand-light: var(--color-primary-500);",
    "\t--color-brand-contrast-light: var(--color-primary-contrast-500);",
    "\t--color-brand-dark: var(--color-primary-400);",
    "\t--color-brand-contrast-dark: var(--color-primary-contrast-400);",
    "",
    "\t/* Page background and text */",
    "\t--color-root-bg-light: var(--color-surface-50);",
    "\t--color-root-bg-dark: var(--color-surface-950);",
    "\t--typo-base--color-light: var(--color-surface-950);",
    "\t--typo-base--color-dark: var(--color-surface-50);",
    "\t--typo-anchor--color-light: var(--color-primary-700);",
    "\t--typo-anchor--color-dark: var(--color-primary-300);",
    "",
    "\t/* Shape and type */",
    `\t--radius-base: ${theme.radius.base};`,
    `\t--radius-container: ${theme.radius.container};`,
    `\t--typo-base--font-family: ${theme.fonts.body};`,
    `\t--typo-heading--font-family: ${theme.fonts.display};`,
    `\t--typo-heading--font-weight: ${theme.headingWeight};`,
    `\t--typo-heading--letter-spacing: ${theme.headingTracking};`,
    "",
    "\t/* Brand-only tokens consumed by base.css */",
    `\t--sm-urb-eyebrow-light: ${theme.eyebrow.light};`,
    `\t--sm-urb-eyebrow-dark: ${theme.eyebrow.dark};`,
    `\t--sm-urb-font-pixel: ${theme.fonts.pixel};`,
    `\t--sm-urb-font-mono: ${theme.fonts.mono};`,
    `\t--sm-urb-shadow-lift: ${theme.shadow};`,
  ];
  return [
    `/* ${theme.title}`,
    `   ${theme.summary}`,
    "   Generated by scripts/generate-themes.mjs. Edit the spec there. */",
    "",
    `[data-theme='${theme.id}'] {`,
    ...body,
    "}",
    "",
  ].join("\n");
}

// Status colors are shared by both brands. Without them Skeleton's success, warning and error
// presets (Badge, Callout, billing states) render with no color.
const STATUS = {
  success: { label: "Success: green", hue: 150, peak: 0.15 },
  warning: { label: "Warning: amber", hue: 80, peak: 0.15, lift: 0.2 },
  error: { label: "Error: red", hue: 25, peak: 0.22 },
};

const SURFACE_PAPER = { label: "Surface: warm paper, shared by both brands", hue: 85, peak: 0.02 };

const themes = [
  {
    id: "urb",
    title: "Ur Brain theme: retro-futurist memory.",
    summary: "Violet from the logo, a chartreuse 'now' highlight, pixel eyebrows, and hard offset shadows.",
    primary: { label: "Primary: Ur Brain violet", hue: 292, peak: 0.22 },
    secondary: { label: "Secondary: teal, the complement to violet", hue: 185, peak: 0.11 },
    tertiary: { label: "Tertiary: chartreuse 'now' highlight", hue: 125, peak: 0.22, lift: 0.35 },
    surface: SURFACE_PAPER,
    radius: { base: "0.5rem", container: "1rem" },
    fonts: {
      body: '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
      display: '"Space Grotesk Variable", "Inter Variable", ui-sans-serif, sans-serif',
      pixel: '"Silkscreen", ui-monospace, monospace',
      mono: '"JetBrains Mono Variable", ui-monospace, monospace',
    },
    // Deep pink on paper and hot pink on the dark page: each reads at 5.4:1 or better in its own mode.
    eyebrow: { light: "oklch(0.500 0.205 355)", dark: "oklch(0.660 0.260 355)" },
    headingWeight: "700",
    headingTracking: "-0.02em",
    shadow: "5px 5px 0 0 var(--color-primary-900)",
  },
  {
    id: "sm",
    title: "StructuredMerge theme: precise spec sheet.",
    summary: "Teal from the existing site, violet as the complement, squarer shapes, hairline rules, and mono-forward type.",
    primary: { label: "Primary: StructuredMerge teal", hue: 185, peak: 0.1 },
    secondary: { label: "Secondary: violet, echoing the merge diagram", hue: 292, peak: 0.2 },
    tertiary: { label: "Tertiary: amber for review and conflict", hue: 75, peak: 0.16 },
    surface: SURFACE_PAPER,
    radius: { base: "0.25rem", container: "0.5rem" },
    fonts: {
      body: '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
      display: '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
      pixel: '"JetBrains Mono Variable", ui-monospace, monospace',
      mono: '"JetBrains Mono Variable", ui-monospace, monospace',
    },
    eyebrow: { light: "var(--color-primary-700)", dark: "var(--color-primary-300)" },
    headingWeight: "650",
    headingTracking: "-0.03em",
    shadow: "0 1px 0 0 var(--color-surface-300)",
  },
  {
    id: "galtzo",
    title: "Galtzo FLOSS theme: warm burnt orange and crisp cyan.",
    summary: "Derived from galtzo.com and the pboling profile palette, sharing semantic tokens and focus styles with SM/URB.",
    primary: { label: "Primary: Galtzo burnt orange", hue: 40, peak: 0.17 },
    secondary: { label: "Secondary: neon cyan accent", hue: 205, peak: 0.14 },
    tertiary: { label: "Tertiary: warm amber focus", hue: 75, peak: 0.16 },
    surface: SURFACE_PAPER,
    radius: { base: "0.35rem", container: "0.5rem" },
    fonts: {
      body: '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
      display: '"Space Grotesk Variable", "Inter Variable", ui-sans-serif, system-ui, sans-serif',
      pixel: '"JetBrains Mono Variable", ui-monospace, monospace',
      mono: '"JetBrains Mono Variable", ui-monospace, monospace',
    },
    eyebrow: { light: "var(--color-primary-700)", dark: "var(--color-secondary-300)" },
    headingWeight: "700",
    headingTracking: "-0.02em",
    shadow: "0 1px 0 0 var(--color-surface-300)",
  },
];

for (const theme of themes) {
  writeFileSync(join(outDir, `${theme.id}.css`), themeBlock(theme));
}

if (WARNINGS.length) {
  console.warn("Contrast warnings (text on a shade cannot reach 4.5:1):");
  for (const warning of WARNINGS) console.warn(`  ${warning}`);
}
