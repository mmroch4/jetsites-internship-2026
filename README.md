# kotlinlang.org — Homepage Migration

Migration of the Kotlin homepage from **Flask + React 17** to **React Router v7 Framework Mode** with server-side rendering.

- [LEGACY.md](./LEGACY.md) — Legacy application reference
- [AI_USAGE.md](./AI_USAGE.md) — AI usage documentation

---

## Getting Started

**Prerequisites:** Node.js 20+, npm

| Command              | Description                              |
| -------------------- | ---------------------------------------- |
| `npm ci`             | Install dependencies                     |
| `npm run dev`        | Dev server (localhost:5173, HMR)         |
| `npm run build`      | Production build                         |
| `npm run start`      | Production server (port 3000)            |
| `npm run typecheck`  | Generate route types + type-check        |

**Docker:**

```bash
docker compose up
```

Serves on port 3000 with `NODE_ENV=production`.

---

## Technology Stack

### Core

| Package                          | Version  | Reason                                                                                   |
| -------------------------------- | -------- | ---------------------------------------------------------------------------------------- |
| React                            | 19       | Latest stable; required by React Router v7                                               |
| React Router                     | 7.12.0   | Framework mode with built-in SSR, aligns with React ecosystem direction                  |
| TypeScript                       | 5.9.2    | Strict mode enabled for type safety                                                      |
| Vite                             | 7.1.7    | Dev server and build tooling                                                             |
| TailwindCSS                      | 4.1.13   | Utility-first CSS; replaces legacy SCSS grid/breakpoints                                 |

### JetBrains / RESCUI

| Package                          | Version  | Reason                                                                                   |
| -------------------------------- | -------- | ---------------------------------------------------------------------------------------- |
| @jetbrains/kotlin-web-site-ui    | 4.14.4   | Header, footer, and shared UI — latest version for consistency with kotlin-web-site repo |
| @rescui/button                   | 0.23.3   | RESCUI component library — latest versions for compatibility with kotlin-web-site        |
| @rescui/card                     | 0.13.10  | "                                                                                        |
| @rescui/switcher                 | 0.12.8   | "                                                                                        |
| @rescui/tab-list                 | 0.16.3   | "                                                                                        |
| @rescui/typography               | 0.24.3   | "                                                                                        |
| @rescui/ui-contexts              | 0.6.0    | "                                                                                        |

### Utilities

| Package                          | Version  | Reason                                                                                   |
| -------------------------------- | -------- | ---------------------------------------------------------------------------------------- |
| highlight.js                     | 11.11.1  | Code highlighting — kept from legacy instead of switching to shiki (see Decisions)        |
| clsx                             | 2.1.1    | Conditional class name composition                                                       |
| tailwind-merge                   | 3.5.0    | Merge Tailwind classes without conflicts                                                 |
| ua-parser-js                     | 2.0.9    | User-agent parsing for OS detection                                                      |

> **Note:** React 19 peer dependency overrides are configured for `react-scrollbar-size` and `react-popper`, which are transitive dependencies from the RESCUI/JetBrains packages that haven't yet declared React 19 compatibility.

---

## Architecture

### Framework

React Router v7 in **Framework Mode** with SSR enabled. Vite handles both the dev server and production builds. The build outputs `build/client/` (static assets) and `build/server/index.js` (SSR entry).

### Component Organization

- **`blocks/<page>/`** — Page-specific sections (e.g., `blocks/home/hero/`, `blocks/home/why-kotlin/`). Each block represents a self-contained section of a page.
- **`components/`** — Shared reusable components (header, footer, container, section, etc.)

### Data Co-location

Static data lives in `data.ts` files alongside the components that consume it (e.g., `blocks/home/hero/cards/data.ts`, `blocks/home/usage/data.ts`).

### ThemeProvider Isolation

Each block wraps itself in its own RESCUI `ThemeProvider` context, allowing independent dark/light theming per section.

### Routing

Defined in `app/routes.ts` using `index()` and `route()` helpers:

```ts
export default [
  index("pages/home/index.tsx"),
  route("robots.txt", "pages/robots/index.tsx"),
  route("sitemap.xml", "pages/sitemap/index.tsx"),
  route("manifest.json", "pages/manifest/index.tsx"),
] satisfies RouteConfig;
```

Non-UI routes (`robots.txt`, `sitemap.xml`, `manifest.json`) are loader-only — they return raw text/XML/JSON responses with no React component rendering.

### Header & Footer

Rendered per-page rather than in the root layout. This allows each page to configure header/footer props independently.

### Styling

- **Tailwind v4** utilities as the primary styling approach
- **Global CSS layers** (`styles/base.css`, `styles/components.css`, `styles/theme.css`, etc.) for resets, fonts, RESCUI overrides, and code highlighting
- **`cn()` utility** (`utils/cn.ts`) — combines `clsx` and `tailwind-merge` to compose RESCUI class generators with Tailwind utilities without conflicts

### SSR Configuration

- Vite plugin stub for `@react-hook/resize-observer` to prevent SSR crashes (see Observations)
- `ssr.noExternal` configured for `@rescui/*`, `@jetbrains/*`, and `@react-hook/*` packages so Vite bundles them into the SSR build
- `define: { global: "globalThis" }` for packages that reference `global`

---

## Project Structure

```
task/
├── .ai/
│   └── GUIDELINES.md              # AI collaboration guidelines
├── app/
│   ├── blocks/
│   │   └── home/
│   │       ├── hero/              # Hero section with feature cards
│   │       │   └── cards/         # Hero card grid (data.ts + component)
│   │       ├── latest-from-kotlin/ # Blog/news section
│   │       ├── start/             # "Start using Kotlin" CTA section
│   │       ├── usage/             # Company logos & usage stats
│   │       └── why-kotlin/        # "Why Kotlin" section
│   │           └── programming-language/ # Code examples with tabs
│   ├── components/
│   │   ├── container/             # Max-width page container
│   │   ├── footer/                # Site footer (kotlin-web-site-ui)
│   │   ├── google-tag-manager/    # GTM script, noscript, and page tracker
│   │   ├── header/                # Site header (kotlin-web-site-ui)
│   │   ├── section/               # Reusable section wrapper
│   │   └── user-agent-info/       # OS detection provider
│   ├── data/
│   │   └── get-release.ts         # Fetches latest Kotlin release info
│   ├── pages/
│   │   ├── home/                  # Homepage route (index)
│   │   ├── manifest/              # manifest.json (loader-only)
│   │   ├── robots/                # robots.txt (loader-only)
│   │   └── sitemap/               # sitemap.xml (loader-only)
│   ├── styles/
│   │   ├── base.css               # CSS reset and base styles
│   │   ├── code-highlight.css     # Custom highlight.js theme
│   │   ├── components.css         # Component-level CSS
│   │   ├── fonts.css              # @font-face declarations
│   │   ├── globals.css            # Main entry — imports all layers
│   │   ├── rescui-overrides.css   # RESCUI style overrides
│   │   └── theme.css              # Tailwind v4 @theme (breakpoints, colors)
│   ├── utils/
│   │   └── cn.ts                  # clsx + tailwind-merge helper
│   ├── root.tsx                   # Root layout (html, head, body, scripts)
│   └── routes.ts                  # Route definitions
├── config/
│   └── index.ts                   # Site-wide configuration constants
├── public/
│   └── assets/                    # Static assets (fonts, images, icons)
├── types/
│   ├── index.d.ts                 # Global type declarations
│   ├── google-tag-manager/        # GTM type definitions
│   └── @jetbrains/               # Type augmentations for kotlin-web-site-ui
├── compose.yml                    # Docker Compose configuration
├── Dockerfile                     # Multi-stage Docker build
├── react-router.config.ts         # React Router framework config
├── tsconfig.json                  # TypeScript config (strict, path aliases)
└── vite.config.ts                 # Vite config (plugins, SSR settings)
```

---

## Key Decisions & Rationale

### 1. Inspired by JetBrains kotlin-web-site repository

Followed team-adopted approaches, project structure, and design patterns from the [kotlin-web-site](https://github.com/JetBrains/kotlin-web-site) repository. This includes component organization, RESCUI usage patterns, and the overall architecture — aiming for consistency with the team's current practices.

### 2. React Router v7 Framework Mode

Chosen as a modern SSR-capable framework that aligns with React's ecosystem direction. Framework mode provides file-based routing, server loaders, and built-in SSR without requiring a separate server setup.

### 3. highlight.js v11 over shiki

Kept highlight.js from the legacy app for continuity. Despite the kotlin-web-site repository using shiki, highlight.js was the technology already in place in the legacy application. The legacy highlighting theme was no longer available in highlight.js v11, so the GitHub theme was customized to match the legacy app's color scheme (see `styles/code-highlight.css`).

### 4. RESCUI components — latest versions

Used the latest versions of all RESCUI packages for enhanced compatibility and alignment with the team's current practices at kotlin-web-site.

### 5. @jetbrains/kotlin-web-site-ui — latest version (4.14.4)

Used the latest version of the header/footer package for consistency with the team's current kotlin-web-site deployment.

### 6. Hero color: Kotlin purple instead of legacy blue

The hero button in the legacy app used a blue color. This was suspected to be a visual inconsistency — Kotlin purple (#7F52FF) was used instead to match the JetBrains website's Kotlin theme.

### 7. Created .ai/GUIDELINES.md

Following the pattern from the official kotlin-web-site repository to standardize AI collaboration practices across the team.

### 8. Tailwind v4 with custom @theme

Replaces the legacy SCSS grid and breakpoints with a modern utility-first approach while preserving the exact breakpoint values from the original design. Custom theme tokens are defined in `styles/theme.css`.

### 9. SSR-first approach

All components are designed for SSR compatibility. Browser-only APIs are guarded behind `useEffect` / `useLayoutEffect` to prevent server-side crashes. Where third-party packages are not SSR-safe, Vite-level workarounds are applied (see Observations).

---

## Observations & Workarounds

The following behaviors were observed during development. They are documented factually and could possibly be bugs in the upstream packages.

### Header search icon visible on mobile despite `hasSearch={false}`

When `hasSearch` is set to `false` on the `@jetbrains/kotlin-web-site-ui` Header component:

- On viewports **≥ 976px**: the search icon correctly has `visibility: hidden` — works as expected
- On viewports **< 976px**: the search icon becomes visible despite `hasSearch` being `false`

This behavior was observed in the `@jetbrains/kotlin-web-site-ui` package and could possibly be a bug in how the responsive styles interact with the `hasSearch` prop.

### Header requires `searchConfig` even when `hasSearch={false}`

The Header component throws an error when trying to destructure `searchConfig` even when `hasSearch` is set to `false`. As a workaround, a `searchConfig` object is passed to the component to prevent the runtime error. This could possibly be a bug in the component's prop handling — one would expect `searchConfig` to be optional when search is disabled.

### Header SSR crash — ResizeObserver during render

The Header component crashes during server-side rendering because `@react-hook/resize-observer` calls `new window.ResizeObserver()` during the render phase — not inside an effect.

**The crash path (step by step):**

1. **Header renders on the server** — `header.js` calls `useResizeObserver` during render:
   ```js
   useResizeObserver(headerRef, entry => {
     setMenuPopupVisible(!!entry.borderBoxSize?.length &&
       entry.borderBoxSize[0].inlineSize <= MENU_POPUP_BREAKPOINT);
   });
   ```

2. **`useResizeObserver` calls `getResizeObserver()` during render** — not inside an effect:
   ```js
   function useResizeObserver(target, callback, options = {}) {
     const resizeObserver = getResizeObserver(options.polyfill); // ← called during render
     // ...
   }
   ```

3. **`getResizeObserver` invokes `createResizeObserver`** (lazy singleton, but the first call happens during render):
   ```js
   let _resizeObserver;
   const getResizeObserver = polyfill =>
     !_resizeObserver
       ? (_resizeObserver = createResizeObserver(polyfill))
       : _resizeObserver;
   ```

4. **`createResizeObserver` accesses `window.ResizeObserver`** — the crash:
   ```js
   const observer = new (polyfill || window.ResizeObserver)((entries, obs) => {
   ```
   On the server, `window` is not defined. This throws `ReferenceError: window is not defined`.

**Why this differs from typical SSR issues:** The `useResizeObserver` hook uses `@react-hook/passive-layout-effect` internally, which is SSR-safe — it falls back to `useEffect` on the server, so the effect body never runs. But the problem is not in the effect. `getResizeObserver()` is called at the top of the hook body, outside any effect, and the singleton `ResizeObserver` instance is created eagerly on the first call during render.

**Workaround applied:** A Vite SSR plugin (`ssrResizeObserverStub` in `vite.config.ts`) replaces the entire `@react-hook/resize-observer` module with a no-op during SSR bundling:

```ts
function ssrResizeObserverStub(): Plugin {
  return {
    name: "ssr-resize-observer-stub",
    enforce: "pre",
    resolveId(source, _importer, options) {
      if (
        this.environment?.name === "ssr" &&
        source === "@react-hook/resize-observer"
      ) {
        return STUB_ID;
      }
    },
    load(id) {
      if (id === STUB_ID) {
        return "export default function useResizeObserver() {}";
      }
    },
  };
}
```

**Suggested upstream fix:** Move `getResizeObserver()` inside the `usePassiveLayoutEffect` callback so it only runs on the client. The library already has the SSR-safe effect hook — it just doesn't use it to protect the observer construction.

---

## Deployment

### Docker

Multi-stage `Dockerfile` using Node 20 Alpine with 4 stages:

1. **development-dependencies-env** — full `npm ci` for build tooling
2. **production-dependencies-env** — `npm ci --omit=dev` for runtime only
3. **build-env** — runs `npm run build` with dev dependencies
4. **final** — copies only production `node_modules` and `build/` output

### Docker Compose

```yaml
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

### Build Output

```
build/
├── client/    # Static assets (JS, CSS, images)
└── server/
    └── index.js  # SSR entry point
```
