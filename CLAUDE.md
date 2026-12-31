# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server (bound to `host: true` / `0.0.0.0`, so reachable on the LAN).
- `npm run build` — production build to `dist/`.
- `npm run preview` — serve the built `dist/` on port 8080.
- `npm run lint` — ESLint over `.js`/`.jsx`; runs with `--max-warnings 0`, so any warning fails the build.

There is no test runner configured in this project.

Deployment is Netlify (`netlify.toml`): build command `npm install && npm run build`, publish dir `dist`.

## Architecture

Single-page React portfolio (Vite, plain JS/JSX — no TypeScript despite the `@types/*` dev deps). The whole site is one scrolling page; there is no router.

- **Composition is top-down and static.** `main.jsx` → `App.jsx` → `Page/Home.jsx`. `Home.jsx` is the layout manifest: it renders every section in order (`Navbar`, `Presentation`, `About`, `Service`, `Experience`, `Timeline`, `Education`, `Project`, `Ending`, `Footer`) plus a floating `Messenger`. To add or reorder a section, edit `Home.jsx`.
- **Components live in `src/components/<name>/`**, each a `Name.jsx` + `name.css` pair. CSS is plain (imported per-component, globally scoped — no CSS modules), so class names are effectively global; keep them namespaced by section.
- **Scroll animations** go through `src/hooks/useScrollAnimation.js` (GSAP + `ScrollTrigger`, registered once in that file). `useScrollAnimation(ref, opts)` animates one element; `useScrollAnimationChildren(ref, opts)` staggers an element's direct children. Both clean up their own ScrollTriggers on unmount. Prefer these hooks over calling GSAP directly so cleanup stays consistent.

## Theming

- Light/dark via `data-theme` on `<html>`: set before first paint by the inline script in `index.html`, then managed by `src/hooks/useTheme.js` (toggle in `Navbar.jsx`). Default is the OS theme; `localStorage["theme"]` is only stored when the visitor picks the other one.
- Colours are CSS variables defined per theme in `src/index.css`. Do not hardcode colours in components; use `rgba(var(--rgb-contrast), <alpha>)` for translucent layers. `--color-white` is the strong text colour and turns dark in the light theme.
- Cards use `--card-border`, `--card-shadow`, `--card-hover-bg` and `--card-hover-shadow` (no-ops in dark). Light-only tweaks sit at the end of each component CSS under `[data-theme="light"]`.
- `data-theme="dark"` on an element keeps that block dark in both themes (used by `Ending` and the project lightbox).

## Internationalization

- i18n is initialized in `src/i18n.js` and imported for its side effect in `main.jsx`. Two locales: `src/locales/fr.json` and `src/locales/en.json`. **French is the default and fallback.**
- Selected language persists to `localStorage["language"]`; the switcher (`components/navbar/Navbar.jsx`) calls `i18n.changeLanguage(...)`.
- All user-facing copy must go through `useTranslation()`/`t("key")` and be added to **both** `fr.json` and `en.json`. Do not hardcode display strings in components.

## Conventions

- **Path alias `@` → `src/`** (configured in `vite.config.js`). Used sparingly today (`components/experience/Experience.jsx`, `constant/svg.js`); prefer it for cross-directory imports.
- Icons come from `react-icons`; tech-stack/brand SVGs are in `src/assets/svg/` and re-exported via `src/constant/svg.js`.
- Indentation is tabs.
- Comments and much of the copy are in French — match the surrounding language when editing a file.

## Known gotchas

- `emailjs-com` is a dependency but the contact form in `components/messenger/Messenger.jsx` actually uses a `mailto:` link, so it only opens the visitor's mail client. Wire up EmailJS if messages must be sent directly.
- Two CVs exist under `src/assets/pdf/` with near-identical names. `CV_Jehovanie_RAMANDRIJOEL.pdf` (underscores, French) is the current one: every download button imports it and the site copy follows it. `CV-Jehovanie-RAMANDRIJOEL.pdf` (hyphens, English) is an older version, no longer imported.
