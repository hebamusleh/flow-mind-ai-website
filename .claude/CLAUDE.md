# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server at localhost:4321
npm run build     # Build for production (outputs to dist/)
npm run preview   # Preview production build locally
```

There are no tests configured in this project.

## Architecture

This is an **Astro 6** project using TypeScript in strict mode. The app is a landing page for "FlowMind AI" — an AI product management SaaS.

**Routing:** Astro's file-based routing under `src/pages/`. Each `.astro` file maps directly to a URL:
- `src/pages/index.astro` → `/` (full landing page with hero, features, pricing, auth sections)
- `src/pages/features.astro` → `/features` (dedicated features page)

**Layout:** `src/layouts/Layout.astro` is the base HTML shell. It loads Google Fonts (Plus Jakarta Sans, Fira Code) and provides `<slot />` for page content.

**Styling approach:** All styles live as `<style is:global>` blocks inside each page component — there is no separate CSS file or CSS framework. Both pages duplicate the same design token CSS variables (`--bg`, `--surface`, `--p1`, etc.) and utility classes (`.grad-text`, `.grad-btn`, `.ghost-btn`). These tokens define the dark theme color palette.

**No integrations** are configured in `astro.config.mjs` — no React, Tailwind, or other adapters. All interactivity is vanilla JS inside `<script>` tags within `.astro` files.
