// Emits versioned, scoped, standalone CSS and JS for the shared Galtzo header
// so Bridgetown (galtzo.com, peterboling.com) and YARD (yard-galtzo) can consume
// the exact same header styling and theme switcher without private npm credentials
// or a Svelte toolchain at build time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkgDir = join(here, "..");
const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"));
const outDir = join(pkgDir, "dist", "galtzo-header");

mkdirSync(outDir, { recursive: true });

const banner = `/*! @9thbit-llc/sm-urb-design galtzo-header v${pkg.version} | MIT License (Galtzo header public artifact) */`;

const css = `${banner}
:root {
  color-scheme: light dark;
  --gh-font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --gh-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --gh-bg: rgba(255, 255, 255, 0.94);
  --gh-surface: #f6f7f9;
  --gh-surface-hover: #e2e8f0;
  --gh-border: #dbe2ea;
  --gh-border-strong: #cbd5e1;
  --gh-text: #111827;
  --gh-text-muted: #475569;
  --gh-accent: #cc4a00;
  --gh-accent-soft: rgba(204, 74, 0, 0.12);
  --gh-accent-contrast: #ffffff;
  --gh-focus: #cc4a00;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --gh-bg: rgba(11, 15, 20, 0.94);
    --gh-surface: #11161e;
    --gh-surface-hover: #1f2937;
    --gh-border: #243040;
    --gh-border-strong: #334155;
    --gh-text: #e6edf3;
    --gh-text-muted: #9fb0c3;
    --gh-accent: #6fe3ff;
    --gh-accent-soft: rgba(111, 227, 255, 0.14);
    --gh-accent-contrast: #0b0f14;
    --gh-focus: #6fe3ff;
  }
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --gh-bg: rgba(11, 15, 20, 0.94);
  --gh-surface: #11161e;
  --gh-surface-hover: #1f2937;
  --gh-border: #243040;
  --gh-border-strong: #334155;
  --gh-text: #e6edf3;
  --gh-text-muted: #9fb0c3;
  --gh-accent: #6fe3ff;
  --gh-accent-soft: rgba(111, 227, 255, 0.14);
  --gh-accent-contrast: #0b0f14;
  --gh-focus: #6fe3ff;
}

:root[data-theme="light"] {
  color-scheme: light;
}

.galtzo-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--gh-bg);
  border-bottom: 1px solid var(--gh-border);
  backdrop-filter: blur(10px);
  font-family: var(--gh-font-sans);
  color: var(--gh-text);
}

.galtzo-header-inner {
  margin: 0 auto;
  width: calc(100% - 2rem);
  max-width: 1280px;
}

.galtzo-header-bar {
  display: flex;
  align-items: center;
  gap: 0.65rem 1rem;
  padding: 0.65rem 0;
}

.galtzo-header-menu {
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem 1rem;
  min-width: 0;
}

.galtzo-header-menu-toggle {
  display: none;
  appearance: none;
  margin-left: auto;
  padding: 0.35rem;
  border: 1px solid var(--gh-border-strong);
  border-radius: 0.4rem;
  background: var(--gh-surface);
  color: var(--gh-text);
  line-height: 0;
  cursor: pointer;
}

.galtzo-header-menu-toggle:hover {
  background: var(--gh-surface-hover);
}

.galtzo-header-icon-close,
.galtzo-header-menu-toggle[aria-expanded="true"] .galtzo-header-icon-open {
  display: none;
}

.galtzo-header-menu-toggle[aria-expanded="true"] .galtzo-header-icon-close {
  display: inline;
}

.galtzo-header-wordmark {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--gh-text);
  text-decoration: none;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: -0.015em;
}

.galtzo-header-wordmark:hover {
  color: var(--gh-accent);
  text-decoration: none;
}

.galtzo-header-mark {
  display: inline-grid;
  place-items: center;
  width: 1.65rem;
  height: 1.65rem;
  border-radius: 0.35rem;
  background: var(--gh-accent);
  color: var(--gh-accent-contrast);
  font-family: var(--gh-font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  line-height: 1;
}

.galtzo-header-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem;
}

.galtzo-header-nav a {
  display: inline-block;
  padding: 0.34rem 0.62rem;
  border-radius: 0.35rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--gh-text-muted);
  text-decoration: none;
}

.galtzo-header-nav a:hover {
  background: var(--gh-surface-hover);
  color: var(--gh-text);
  text-decoration: none;
}

.galtzo-header-nav a.is-active,
.galtzo-header-nav a[aria-current="page"] {
  background: var(--gh-accent-soft);
  color: var(--gh-accent);
}

.galtzo-header-theme-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 0.45rem;
  border: 1px solid var(--gh-border-strong);
  background: var(--gh-surface);
}

.galtzo-header-theme-btn {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--gh-text-muted);
  font-family: var(--gh-font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.2;
  padding: 0.28rem 0.55rem;
  border-radius: 0.32rem;
  cursor: pointer;
}

.galtzo-header-theme-btn:hover {
  color: var(--gh-text);
  background: var(--gh-surface-hover);
}

.galtzo-header-theme-btn.is-active,
.galtzo-header-theme-btn[aria-pressed="true"] {
  background: var(--gh-accent);
  color: var(--gh-accent-contrast);
}

.galtzo-header-board-slot {
  border-top: 1px solid var(--gh-border);
  background: var(--gh-surface);
  color: var(--gh-text);
  padding: 0.45rem 0;
}

.galtzo-header-board-slot flappy-board.flappy-theme-neon {
  --flappy-board-bg: #e7ebf0;
  --flappy-board-border: #cbd5e1;
  --flappy-board-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.7), 0 4px 12px rgb(15 23 42 / 0.08);
  --flappy-cell-bg: #ffffff;
  --flappy-cell-fg: #0f172a;
  --flappy-label-cell-bg: #fff7ed;
  --flappy-label-cell-fg: #b84200;
  --flappy-cell-face:
    linear-gradient(180deg, rgb(255 255 255 / 0.7), transparent 45%),
    var(--flappy-cell-bg);
  --flappy-label-cell-face:
    linear-gradient(180deg, rgb(255 255 255 / 0.5), transparent 45%),
    var(--flappy-label-cell-bg);
  --flappy-cell-shadow:
    inset 0 0 0 1px rgb(15 23 42 / 0.08), inset 0 -1px 0 rgb(15 23 42 / 0.14);
  --flappy-split-color: rgb(15 23 42 / 0.14);
  --flappy-glow: none;
  --flappy-active-glow: none;
  --flappy-leaf-shade: 0.85;
  --flappy-focus-ring: #cc4a00;
  --flappy-button-border: #cbd5e1;
  --flappy-button-active-bg: #cc4a00;
  --flappy-button-active-fg: #ffffff;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .galtzo-header-board-slot {
    background: #07090c;
    color: #eafaff;
  }

  :root:not([data-theme="light"]) .galtzo-header-board-slot flappy-board.flappy-theme-neon {
    --flappy-board-bg: #07090c;
    --flappy-board-border: #1b2733;
    --flappy-board-shadow:
      inset 0 1px 0 rgb(120 220 255 / 0.06), 0 8px 24px rgb(0 0 0 / 0.45);
    --flappy-cell-bg: #10151b;
    --flappy-cell-fg: #eafaff;
    --flappy-label-cell-bg: #0c1116;
    --flappy-label-cell-fg: #6fe3ff;
    --flappy-cell-face:
      linear-gradient(180deg, rgb(255 255 255 / 0.05), transparent 40%),
      var(--flappy-cell-bg);
    --flappy-label-cell-face:
      linear-gradient(180deg, rgb(255 255 255 / 0.04), transparent 40%),
      var(--flappy-label-cell-bg);
    --flappy-cell-shadow:
      inset 0 0 0 1px rgb(111 227 255 / 0.08), inset 0 -1px 0 rgb(0 0 0 / 0.4);
    --flappy-split-color: rgb(0 0 0 / 0.6);
    --flappy-active-glow: 0 0 4px rgb(111 227 255 / 0.55);
    --flappy-leaf-shade: 0.6;
    --flappy-focus-ring: #6fe3ff;
    --flappy-button-border: #1b2733;
    --flappy-button-active-bg: #6fe3ff;
    --flappy-button-active-fg: #07090c;
  }
}

:root[data-theme="dark"] .galtzo-header-board-slot {
  background: #07090c;
  color: #eafaff;
}

:root[data-theme="dark"] .galtzo-header-board-slot flappy-board.flappy-theme-neon {
  --flappy-board-bg: #07090c;
  --flappy-board-border: #1b2733;
  --flappy-board-shadow:
    inset 0 1px 0 rgb(120 220 255 / 0.06), 0 8px 24px rgb(0 0 0 / 0.45);
  --flappy-cell-bg: #10151b;
  --flappy-cell-fg: #eafaff;
  --flappy-label-cell-bg: #0c1116;
  --flappy-label-cell-fg: #6fe3ff;
  --flappy-cell-face:
    linear-gradient(180deg, rgb(255 255 255 / 0.05), transparent 40%),
    var(--flappy-cell-bg);
  --flappy-label-cell-face:
    linear-gradient(180deg, rgb(255 255 255 / 0.04), transparent 40%),
    var(--flappy-label-cell-bg);
  --flappy-cell-shadow:
    inset 0 0 0 1px rgb(111 227 255 / 0.08), inset 0 -1px 0 rgb(0 0 0 / 0.4);
  --flappy-split-color: rgb(0 0 0 / 0.6);
  --flappy-active-glow: 0 0 4px rgb(111 227 255 / 0.55);
  --flappy-leaf-shade: 0.6;
  --flappy-focus-ring: #6fe3ff;
  --flappy-button-border: #1b2733;
  --flappy-button-active-bg: #6fe3ff;
  --flappy-button-active-fg: #07090c;
}

.galtzo-header a:focus-visible,
.galtzo-header button:focus-visible {
  outline: 2px solid var(--gh-focus);
  outline-offset: 2px;
}

@media (max-width: 720px) {
  .galtzo-header-inner {
    width: calc(100% - 1.25rem);
  }
  .galtzo-header-bar {
    flex-wrap: wrap;
    padding: 0.5rem 0;
  }
  /* Collapse behind the menu button once the script has wired it up.
     Without JavaScript the menu stays visible and wraps. */
  .galtzo-header.has-menu-toggle .galtzo-header-menu-toggle {
    display: inline-flex;
  }
  .galtzo-header.has-menu-toggle .galtzo-header-menu {
    display: none;
  }
  .galtzo-header-menu {
    flex-basis: 100%;
  }
  .galtzo-header.has-menu-toggle .galtzo-header-menu {
    flex-direction: column;
    align-items: stretch;
  }
  .galtzo-header.has-menu-toggle.is-menu-open .galtzo-header-menu {
    display: flex;
    padding: 0.25rem 0 0.5rem;
    border-top: 1px solid var(--gh-border);
  }
  header.galtzo-header.has-menu-toggle .galtzo-header-menu nav.galtzo-header-nav {
    flex-direction: column;
    align-items: stretch;
  }
  header.galtzo-header.has-menu-toggle .galtzo-header-menu nav.galtzo-header-nav a {
    text-align: left;
    padding: 0.6rem 0.65rem;
    font-size: 1rem;
  }
  .galtzo-header-theme-switch {
    align-self: flex-start;
  }
  .galtzo-header-board-slot {
    padding: 0.35rem 0;
  }
}

/* Specificity guards against legacy host site header/nav rules */
header.galtzo-header {
  display: block;
  width: 100%;
  margin: 0 0 1rem 0;
  padding: 0;
}

header.galtzo-header nav.galtzo-header-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.3;
  margin: 0;
  padding: 0;
}

header.galtzo-header nav.galtzo-header-nav a {
  font-size: 0.875rem;
  line-height: 1.3;
}

.galtzo-header-board-slot flappy-board {
  display: block;
  width: 100%;
}

.galtzo-board-fallback {
  margin: 0;
  padding: 0.35rem 0.65rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--gh-font-mono);
  font-size: 0.82rem;
  background: #10151b;
  border: 1px solid #1b2733;
  border-radius: 0.35rem;
}

.galtzo-board-fallback a {
  color: #6fe3ff;
  text-decoration: none;
}

.galtzo-board-fallback a:hover {
  text-decoration: underline;
}
`;

const js = `${banner}
(function () {
  var STORAGE_KEY = "theme";

  function readMode() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "light" || stored === "dark") return stored;
    } catch (_) {}
    return "system";
  }

  function applyDoc(doc, mode) {
    if (!doc || !doc.documentElement) return;
    if (mode === "light" || mode === "dark") {
      doc.documentElement.setAttribute("data-theme", mode);
    } else {
      doc.documentElement.removeAttribute("data-theme");
    }
  }

  function syncIframe(mode) {
    var nav = document.getElementById("nav");
    if (!nav || !nav.contentDocument) return;
    try {
      applyDoc(nav.contentDocument, mode);
    } catch (_) {}
  }

  function updateButtons(mode) {
    var btns = document.querySelectorAll("[data-galtzo-theme-choice]");
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      var active = btn.getAttribute("data-galtzo-theme-choice") === mode;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    }
  }

  function setMode(mode) {
    try {
      if (mode === "light" || mode === "dark") {
        window.localStorage.setItem(STORAGE_KEY, mode);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_) {}
    applyDoc(document, mode);
    syncIframe(mode);
    updateButtons(mode);
  }

  // Narrow screens collapse the nav and theme switch behind a menu button.
  // CSS only collapses once this has run, so the menu stays usable without JS.
  function initMenu() {
    var header = document.querySelector(".galtzo-header");
    var toggle = header && header.querySelector(".galtzo-header-menu-toggle");
    var menu = header && header.querySelector(".galtzo-header-menu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      header.classList.toggle("is-menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    header.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && header.classList.contains("is-menu-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    menu.addEventListener("click", function (ev) {
      if (ev.target.closest && ev.target.closest("a")) setOpen(false);
    });
    document.addEventListener("click", function (ev) {
      if (!header.contains(ev.target)) setOpen(false);
    });
    header.classList.add("has-menu-toggle");
  }

  function init() {
    initMenu();
    var mode = readMode();
    applyDoc(document, mode);
    syncIframe(mode);
    updateButtons(mode);

    var btns = document.querySelectorAll("[data-galtzo-theme-choice]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        var choice = ev.currentTarget.getAttribute("data-galtzo-theme-choice");
        if (choice === "system" || choice === "light" || choice === "dark") {
          setMode(choice);
        }
      });
    }

    var nav = document.getElementById("nav");
    if (nav) {
      nav.addEventListener("load", function () {
        syncIframe(readMode());
      });
    }

    window.addEventListener("storage", function (ev) {
      if (ev.key === STORAGE_KEY || ev.key === null) {
        var next = readMode();
        applyDoc(document, next);
        syncIframe(next);
        updateButtons(next);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
`;

const license = `MIT License (Galtzo Header Public Artifact)

Copyright (c) 2026 Peter H. Boling / 9thBit LLC

Permission is hereby granted, free of charge, to any person obtaining a copy of
the Galtzo header artifact files (\`galtzo-header.css\`, \`galtzo-header.js\`, and
\`galtzo-header.ts\`), to deal in them without restriction, including without
limitation the rights to use, copy, modify, merge, publish, distribute,
sublicense, and/or sell copies, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the artifact.

THE ARTIFACT IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
`;

writeFileSync(join(outDir, "galtzo-header.css"), css, "utf8");
writeFileSync(join(outDir, "galtzo-header.js"), js, "utf8");
writeFileSync(join(outDir, "LICENSE-GALTZO-HEADER.md"), license, "utf8");
writeFileSync(
  join(outDir, "manifest.json"),
  JSON.stringify(
    {
      name: "galtzo-header",
      version: pkg.version,
      license: "MIT",
      files: ["galtzo-header.css", "galtzo-header.js", "LICENSE-GALTZO-HEADER.md"],
    },
    null,
    2
  ) + "\n",
  "utf8"
);
