# AI Guidelines — kotlinlang.org

## 1. Project Overview

This is the source code for the Kotlin programming language homepage ([kotlinlang.org](https://kotlinlang.org)).

The site was migrated from a legacy Flask + React 17 application to **React Router v7 Framework Mode** with server-side rendering (SSR). The legacy app is documented in `LEGACY.md` at the repository root.

Currently the site has a single page (the homepage). More pages will be added over time — see [Section 6](#6-routing-and-adding-new-pages) for how to add new pages.

## 2. Technology Stack

### Core

| Package | Version |
|---|---|
| React Router | 7.12.0 |
| React | 19.2.4 |
| TypeScript | 5.9.2 |
| Vite | 7.1.7 |
| TailwindCSS | 4.1.13 |

### RESCUI Component Library

| Package | Purpose |
|---|---|
| `@rescui/button` | Button component |
| `@rescui/card` | Card component (`cardCn()`) |
| `@rescui/switcher` | Switcher/toggle component |
| `@rescui/tab-list` | Tab list component |
| `@rescui/typography` | Typography styles (`useTextStyles()`) |
| `@rescui/ui-contexts` | Theme context (`ThemeProvider`) |

### Other Dependencies

| Package | Purpose |
|---|---|
| `@jetbrains/kotlin-web-site-ui` (4.14.4) | Header and Footer components |
| `clsx` | Conditional class string construction |
| `tailwind-merge` | Tailwind class deduplication and conflict resolution |
| `highlight.js` | Code syntax highlighting |
| `ua-parser-js` | User-agent parsing |
| `isbot` | Bot detection |
| `body-scroll-lock` | Scroll lock for modals/overlays |
| `@react-hook/resize-observer` | ResizeObserver hook (client-only) |

### Important Notes

- **React 19 peer dependency overrides** — `react-scrollbar-size` and `react-popper` (transitive deps from RESCUI) expect React 18. The `overrides` field in `package.json` resolves them to the project's React 19.
- **No test framework** is configured.
- **No linter** is configured.

## 3. Build and Development Instructions

### Prerequisites

- Node.js 20+
- npm

### Commands

```bash
# Install dependencies (clean install)
npm ci

# Start dev server (localhost:5173, with HMR)
npm run dev

# Production build
npm run build

# Start production server (port 3000)
npm run start

# Type-check (generates React Router types, then runs tsc)
npm run typecheck
```

### Docker

```bash
# Build and run production container (port 3000)
docker compose up
```

### Auto-Generated Types

React Router generates route type helpers into `.react-router/types/`. These are created automatically during `dev` and `build`, or manually via `react-router typegen` (which `typecheck` runs first). The `.react-router/` directory is gitignored — never edit files inside it.

## 4. Scripts Overview

| Script | Command | Type | Description |
|---|---|---|---|
| `dev` | `react-router dev` | Long-running | Starts Vite dev server with HMR on port 5173 |
| `build` | `react-router build` | One-shot | Creates production build in `build/` |
| `start` | `react-router-serve ./build/server/index.js` | Long-running | Serves production build on port 3000 |
| `typecheck` | `react-router typegen && tsc` | One-shot | Generates route types, then runs TypeScript compiler |

## 5. Component Architecture

### Directory Layout

- **`app/blocks/<page>/`** — Page-specific section components. These are **not reusable** across pages. Each block renders a full-width section of a page (e.g., hero, why-kotlin, usage).
- **`app/components/`** — Shared reusable UI components (Container, Section, Header, Footer, GTM components).

### Data Co-location

Static data lives in `data.ts` files alongside the component that consumes it:

```
app/blocks/home/hero/cards/
├── data.ts      ← card data
└── index.tsx    ← Cards component
```

### Export Conventions

- **Named exports** for block components and shared components:
  ```tsx
  // app/blocks/home/hero/index.tsx
  export function HeaderSection() { ... }
  ```
- **Default exports** for page route modules:
  ```tsx
  // app/pages/home/index.tsx
  export default function HomePage() { ... }
  ```

### ThemeProvider Wrapping Pattern

Each block wraps its content in a `ThemeProvider` to set the RESCUI theme (dark or light) for that section. The internal content component uses RESCUI hooks, and the exported component wraps it:

```tsx
function WhyKotlinContent({ initialTabIndex }: { initialTabIndex: number }) {
  const textCn = useTextStyles();
  return (
    <Section>
      <Container>
        <h2 className={textCn("rs-hero")}>Why Kotlin</h2>
        {/* ... */}
      </Container>
    </Section>
  );
}

export function WhyKotlinSection({ initialTabIndex }: { initialTabIndex: number }) {
  return (
    <ThemeProvider theme="light">
      <WhyKotlinContent initialTabIndex={initialTabIndex} />
    </ThemeProvider>
  );
}
```

## 6. Routing and Adding New Pages

### Route Definitions

Routes are defined in `app/routes.ts` using React Router helpers:

```ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("pages/home/index.tsx"),
  route("robots.txt", "pages/robots/index.tsx"),
  route("sitemap.xml", "pages/sitemap/index.tsx"),
  route("manifest.json", "pages/manifest/index.tsx"),
] satisfies RouteConfig;
```

### Current Routes

| Path | Module | Type |
|---|---|---|
| `/` | `pages/home/index.tsx` | UI page (default export + optional loader) |
| `/robots.txt` | `pages/robots/index.tsx` | Non-UI (loader only, returns `Response`) |
| `/sitemap.xml` | `pages/sitemap/index.tsx` | Non-UI (loader only, returns `Response`) |
| `/manifest.json` | `pages/manifest/index.tsx` | Non-UI (loader only, returns `Response`) |

### Adding a New Page

1. **Create the page module** at `app/pages/<page-name>/index.tsx`:
   ```tsx
   import type { Route } from "./+types";
   import { Header } from "~/components/header";
   import { Footer } from "~/components/footer";
   // Import your blocks...

   export function loader() {
     // Optional: return server-computed data
     return { /* ... */ };
   }

   export default function PageName({ loaderData }: Route.ComponentProps) {
     return (
       <>
         <Header currentUrl="/<page-name>" />
         <main>
           {/* Your block components */}
         </main>
         <Footer />
       </>
     );
   }
   ```

2. **Create block components** in `app/blocks/<page-name>/`:
   - Each block is a full-width section component
   - Wrap in `ThemeProvider` as needed
   - Co-locate data in `data.ts` files

3. **Add the route** in `app/routes.ts`:
   ```ts
   route("<page-name>", "pages/<page-name>/index.tsx"),
   ```

4. **Update the sitemap** in `app/pages/sitemap/index.tsx` — add the new URL to the `urls` array.

5. **Run typecheck** to generate route types and verify:
   ```bash
   npm run typecheck
   ```

### Non-UI Routes

Non-UI routes (robots.txt, sitemap.xml, manifest.json) export only a `loader()` function that returns a raw `Response` object. They have no default component export.

```tsx
export function loader() {
  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
```

### Header and Footer

The `Header` and `Footer` are **per-page**, imported and rendered inside each page component — they are not in the root layout (`app/root.tsx`). Always include them when creating a new page.

## 7. Styling System

### CSS Entry Point

`app/styles/globals.css` imports all CSS in order:

```css
@import "tailwindcss";

@import "./theme.css";
@import "./fonts.css";
@import "./base.css";
@import "./components.css";
@import "./rescui-overrides.css";
@import "./code-highlight.css";
```

### Tailwind v4 Theme Configuration

Custom theme values are defined in `app/styles/theme.css` using the `@theme` directive:

**Breakpoints** (overrides Tailwind defaults):

| Breakpoint | Width |
|---|---|
| `md` | 640px |
| `lg` | 1000px |
| `xl` | 1276px |
| `cart-mobile` | 768px |

**Custom Colors** (`kotlin-*`):

| Token | Value |
|---|---|
| `kotlin-dark` | `#27282C` |
| `kotlin-purple` | `#7F52FF` |
| `kotlin-purple-dim` | `rgba(127, 82, 255, 0.8)` |
| `kotlin-code-bg` | `#F5F5F5` |
| `kotlin-code-fg` | `#333` |
| `kotlin-gradient-red` | `#EF4857` |
| `kotlin-gradient-pink` | `#DE4970` |
| `kotlin-gradient-violet` | `#B44DB0` |

**Fonts**:
- `--font-sans`: Inter
- `--font-mono`: JetBrains Mono
- `--font-serif`: GraublauSlab Regular

### CSS Layers

| File | Purpose |
|---|---|
| `base.css` | Global base styles |
| `components.css` | Reusable component styles |
| `rescui-overrides.css` | Overrides for RESCUI library styles |
| `code-highlight.css` | highlight.js theme styles |
| `fonts.css` | `@font-face` declarations |

### `cn()` Utility

Always use the `cn()` utility from `~/utils/cn` for dynamic or conditional class names. It combines `clsx` (conditional joining) with `tailwind-merge` (conflict resolution):

```tsx
import { cn } from "~/utils/cn";

<div className={cn("base-classes", conditional && "extra-class", className)} />
```

### RESCUI Integration

RESCUI components provide their own class name generators. Combine them with Tailwind classes using `cn()`:

```tsx
import { useTextStyles } from "@rescui/typography";
import { cardCn } from "@rescui/card";
import { cn } from "~/utils/cn";

const textCn = useTextStyles();

// Typography
<h2 className={textCn("rs-hero")}>Title</h2>
<p className={cn(textCn("rs-text-2"), "mt-8")}>Text with spacing</p>
<a className={textCn("rs-link")} href="...">Link</a>

// Cards
<div className={cn(
  cardCn({ theme: "light", mode: "classic", isClickable: true }),
  "col-span-12 md:col-span-6",
)} />
```

### No CSS Modules

This project does **not** use CSS Modules. All styling is done through Tailwind utility classes and global CSS layers.

## 8. SSR Considerations

### Configuration

SSR is enabled in `react-router.config.ts`:

```ts
export default {
  ssr: true,
} satisfies Config;
```

### Vite SSR Configuration (`vite.config.ts`)

- **`ssrResizeObserverStub` plugin** — Stubs `@react-hook/resize-observer` during SSR to avoid `ResizeObserver is not defined` errors. The stub returns a no-op function.
- **`ssr.noExternal`** — Forces Vite to bundle these packages during SSR (they don't ship SSR-compatible builds):
  ```ts
  ssr: {
    noExternal: [/@rescui\//, /@jetbrains\//, /@react-hook\//],
  }
  ```
- **`global: "globalThis"`** — Polyfills `global` as `globalThis` for packages that reference Node's `global`.

### Browser-Only Code

Code that accesses `window`, `document`, or `localStorage` must be guarded behind `useEffect` or `useLayoutEffect`, which only run on the client:

```tsx
// Correct: browser API in useLayoutEffect
useLayoutEffect(() => {
  const saved = localStorage.getItem("key");
  setState(saved);
}, []);

// Correct: browser API in useEffect
useEffect(() => {
  localStorage.setItem("key", value);
}, [value]);
```

### SSR-Safe Libraries

- **highlight.js** — Its string-based API (`hljs.highlight(code, { language })`) does not require a DOM and is SSR-safe.

### Loader Functions

Loader functions run **server-side only** and should return deterministic data. The home page loader uses `Math.random()` to select a random initial tab index — this is intentional and runs once per server request.

### Known Limitations

- The **Header** component (from `@jetbrains/kotlin-web-site-ui`) is not fully SSR-compatible. It renders on the client after hydration.

## 9. Key Directories

```
task/
├── app/
│   ├── blocks/                    # Page-specific section components
│   │   └── home/                  # Homepage blocks
│   │       ├── hero/              # Hero section with cards
│   │       │   └── cards/         # Feature cards grid
│   │       ├── latest-from-kotlin/# Latest news section
│   │       ├── start/             # Getting started section
│   │       ├── usage/             # Usage highlights / testimonials
│   │       └── why-kotlin/        # Why Kotlin section
│   │           └── programming-language/  # Tabbed code examples
│   ├── components/                # Shared reusable components
│   │   ├── container/             # Max-width centered container
│   │   ├── footer/                # Site footer (wraps @jetbrains/kotlin-web-site-ui)
│   │   ├── google-tag-manager/    # GTM script, noscript, page tracker
│   │   ├── header/                # Site header (wraps @jetbrains/kotlin-web-site-ui)
│   │   ├── section/               # Full-width section wrapper
│   │   └── user-agent-info/       # UA detection provider
│   ├── data/                      # Shared data utilities
│   │   └── get-release.ts         # Kotlin release version info
│   ├── pages/                     # Route page modules
│   │   ├── home/                  # Homepage (index route)
│   │   ├── manifest/              # /manifest.json (loader-only)
│   │   ├── robots/                # /robots.txt (loader-only)
│   │   └── sitemap/               # /sitemap.xml (loader-only)
│   ├── styles/                    # CSS files
│   │   ├── globals.css            # Entry point — imports all other CSS
│   │   ├── theme.css              # Tailwind v4 @theme config
│   │   ├── base.css               # Base/reset styles
│   │   ├── components.css         # Component styles
│   │   ├── rescui-overrides.css   # RESCUI library overrides
│   │   ├── code-highlight.css     # highlight.js theme
│   │   └── fonts.css              # @font-face declarations
│   ├── utils/                     # Utility functions
│   │   └── cn.ts                  # clsx + tailwind-merge wrapper
│   ├── root.tsx                   # Root layout, meta, links, GTM, error boundary
│   └── routes.ts                  # Route definitions
├── config/
│   └── index.ts                   # App constants (Algolia, GTM, origin)
├── public/
│   └── assets/                    # Static assets (images, fonts)
├── types/
│   ├── index.d.ts                 # Global type augmentations (Window.dataLayer)
│   ├── google-tag-manager/        # GTM event type definitions
│   └── @jetbrains/               # Type declarations for untyped packages
├── build/                         # Production build output (gitignored)
├── .react-router/                 # Auto-generated route types (gitignored)
├── package.json
├── tsconfig.json
├── vite.config.ts
├── react-router.config.ts
├── Dockerfile
├── compose.yml
└── LEGACY.md                      # Legacy Flask + React 17 app documentation
```

## 10. Data and Configuration

### Static Data

Static data is stored as TypeScript objects in co-located `data.ts` files next to the component that uses them. This keeps data close to its consumer and makes it easy to find.

### Server-Side Data (Loaders)

React Router `loader()` functions run on the server before rendering. Use them for:
- Randomized or per-request data (e.g., random tab selection on homepage)
- Data that requires server-side computation

```tsx
export function loader() {
  return { initialTabIndex: Math.floor(Math.random() * tabs.length) };
}
```

### Kotlin Release Data

`app/data/get-release.ts` exports a `getRelease()` function returning the latest Kotlin version and release URLs.

### App Configuration

`config/index.ts` contains app-level constants:

| Export | Value | Purpose |
|---|---|---|
| `SEARCH_CONFIG` | Algolia credentials | Search configuration (ID: `7961PKYRXV`) |
| `GTM_ID` | `GTM-5P98` | Google Tag Manager container ID |
| `ORIGIN` | `https://kotlinlang.org` | Canonical site origin |

### Path Aliases

Defined in `tsconfig.json` and resolved by `vite-tsconfig-paths`:

| Alias | Maps To | Usage |
|---|---|---|
| `~/*` | `./app/*` | App source files |
| `~types/*` | `./types/*` | Type declarations |
| `~public/*` | `./public/*` | Public static assets |
| `~config/*` | `./config/*` | Configuration files |

### Type Declarations

- `types/index.d.ts` — Augments `Window` with `dataLayer` for GTM.
- `types/google-tag-manager/index.ts` — GTM event interfaces (`GTMPageViewEvent`, `GTMPurchaseEvent`, `GTMInteractionEvent`, `GTMPushPayload`).
- `types/@jetbrains/kotlin-web-site-ui/index.d.ts` — Type declarations for the untyped `@jetbrains/kotlin-web-site-ui` Header and Footer components.

## 11. Google Tag Manager Integration

**Container ID:** `GTM-5P98` (configured in `config/index.ts`)

### Components

| Component | File | Purpose |
|---|---|---|
| `GTMScript` | `app/components/google-tag-manager/script.tsx` | Injects GTM `<script>` tag in `<head>` |
| `GTMNoScript` | `app/components/google-tag-manager/no-script.tsx` | `<noscript>` fallback iframe in `<body>` |
| `GTMPageTracker` | `app/components/google-tag-manager/page-tracker.tsx` | Pushes `page_view` events on route changes via `useEffect` + `useLocation` |

All three are rendered in the root layout (`app/root.tsx`), so they apply to every page automatically.

### Event Types

Defined in `types/google-tag-manager/index.ts`:

- `GTMPageViewEvent` — `{ event: "page_view", page_path, page_title? }`
- `GTMPurchaseEvent` — `{ event: "purchase", value, currency, transaction_id, items? }`
- `GTMInteractionEvent` — Generic `{ event: string, [key: string]: unknown }`
- `GTMPushPayload` — Union of all event types

### Window Augmentation

`types/index.d.ts` augments the global `Window` interface with `dataLayer: GTMPushPayload[]`.

## 12. Docker and Deployment

### Multi-Stage Dockerfile

The Dockerfile uses Node 20 Alpine with four stages:

| Stage | Purpose |
|---|---|
| `development-dependencies-env` | Installs all dependencies (`npm ci`) |
| `production-dependencies-env` | Installs production dependencies only (`npm ci --omit=dev`) |
| `build-env` | Runs `npm run build` with dev dependencies |
| Final | Copies only `package.json`, prod `node_modules`, and `build/` — runs `npm run start` |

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

- `build/client/` — Static assets served directly
- `build/server/index.js` — SSR server entry point, served by `react-router-serve`

## 13. Code Style and Conventions

### TypeScript

- **Strict mode** enabled in `tsconfig.json`
- **`verbatimModuleSyntax: true`** — Always use `import type` for type-only imports:
  ```tsx
  import type { Route } from "./+types";
  import type { HTMLAttributes } from "react";
  ```
- **ESM throughout** — `"type": "module"` in `package.json`

### Component Props

- Use inline types or interfaces for props
- Extend `HTMLAttributes` when wrapping native elements:
  ```tsx
  type SectionProps = {
    children: React.ReactNode;
    className?: string;
  } & HTMLAttributes<HTMLElement>;
  ```

### RESCUI Usage Pattern

1. Call the RESCUI hook to get the class name generator
2. Use it for RESCUI-specific styles
3. Combine with Tailwind classes using `cn()` when needed

```tsx
const textCn = useTextStyles();

<h2 className={textCn("rs-hero")}>Title</h2>
<p className={cn(textCn("rs-text-2"), "mt-8")}>With spacing</p>
```

### ThemeProvider Isolation

Each block that uses RESCUI components wraps its content in a `ThemeProvider`. This ensures the correct theme context regardless of where the block is rendered. The internal content is a separate function component (not inlined), so RESCUI hooks resolve against the correct provider.

### Image Paths

Use absolute paths from the public directory root:

```tsx
<img src="/assets/images/jetbrains-logo.svg" alt="JetBrains Logo" />
```

### Named vs Default Exports

- **Named exports**: Block components (`export function HeaderSection`), shared components, utilities, data
- **Default exports**: Page route modules only (`export default function Home`)
