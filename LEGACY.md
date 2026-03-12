# Legacy Application Reference

This document describes the legacy kotlinlang.org homepage application that this project migrates. The original source lives in the `../legacy/` directory.

## Overview

The legacy app is a **Flask + Webpack + React 17** stack serving a single-page homepage for kotlinlang.org. The backend renders Jinja2 templates with server-side injected React components (header/footer), while the main page content is a client-side React app mounted to a `#react-app` div.

The site runs via Docker Compose with two services: a Python Flask backend (port 8080) and a Webpack dev server (port 9000) that proxies non-asset requests to Flask.

---

## Architecture

### Request Flow

```
Browser → Webpack Dev Server (:9000)
            │
            ├─ /_assets/*  → Webpack bundles (JS/CSS)
            └─ /*          → Proxy to Flask (:8080)
                              │
                              ├─ Renders Jinja2 templates
                              ├─ Injects navigation from _nav.yml
                              ├─ Injects site data from YAML files
                              ├─ SSRs header/footer via Node subprocess
                              └─ Returns HTML with #react-app mount point
                                    │
                                    └─ Client hydrates:
                                       ├─ Header/Footer (from HTML comments)
                                       └─ React app (renders all sections)
```

### Webpack Entry Points

Defined in `webpack.config.js`:

| Entry          | File                              | Purpose                          |
|----------------|-----------------------------------|----------------------------------|
| `common`       | `static/js/page/common.js`       | Polyfills, OS/browser detection, KTL component init |
| `index`        | `static/js/page/index/index.js`  | Homepage React app               |
| `styles-v2`    | `static/css/styles-v2.scss`      | Global stylesheet (reset + fonts)|

Output goes to `_assets/` with files named `[name].js` and `[name].css`.

---

## Backend (Flask)

**Entry point:** `kotlin-website.py`

### Key Responsibilities

- **Template rendering** with Jinja2 (`templates/base.html` → `templates/pages/index.html`)
- **Data loading** from YAML files in `data/` directory (all non-underscore-prefixed `.yml` files)
- **Navigation processing** from `data/_nav.yml` with active state calculation based on request path
- **Asset versioning** via MD5 hash query parameters (`?v=<hash>`)
- **KTL Component extension** — custom Jinja2 tag `{% ktl_component "name" prop=value %}` that executes a Node.js script to SSR React components, wrapping output in HTML comments

### Template Hierarchy

```
templates/base.html
├── inc/head.html          (meta tags, GTM, favicons, social tags, CSS links)
└── pages/index.html       (homepage: sets restyled="v2", dark header theme,
                             preloads JetBrains Mono fonts, mounts #react-app)
```

### Data Files (YAML)

| File               | Content                                    |
|--------------------|--------------------------------------------|
| `data/_nav.yml`    | Main navigation structure with URL patterns for active state |
| `data/releases.yml`| Latest Kotlin release info (version 1.6.20)|
| `data/last-news.yml`| 4 latest blog post links                 |
| `data/testimonials.yml`| 6 company testimonials with logos      |

---

## Frontend (React)

### Component Tree

The entire homepage is a single React app rendered client-side:

```
<ThemeProvider theme="dark">          ← @rescui/ui-contexts, wraps entire page
  <div className="overview-page">     ← Dark background (#27282C)
    <HeaderSection />                 ← Hero with CTA buttons + feature cards
    <LatestFromKotlinSection />       ← News banner + blog links
    <WhyKotlinSection />              ← Code tabs + feature sections (light theme)
    <UsageSection />                  ← Company testimonials with sort (light theme)
    <StartSection />                  ← Final CTA with gradient (dark theme)
  </div>
</ThemeProvider>
```

### KTL Components (Header/Footer)

The global site header and footer are **not** part of the React app. They use a custom hydration mechanism:

1. Flask's `KTLComponentExtension` runs `scripts/react-renderer/compile.js` via Node.js subprocess
2. The SSR output is embedded as HTML comments: `<!-- ktl_component: {"name": "header", "props": {...}} -->`
3. `common.js` calls `initComponents()` which finds these comments, parses them, and hydrates React components into the adjacent DOM elements

**Header:** Uses `@jetbrains/kotlin-web-site-ui/dist/header.js` — the JetBrains global header component. Props include `productWebUrl`, `hasSearch`, `dropdownTheme`, `currentUrl`.

**Footer:** Uses `@jetbrains/kotlin-web-site-ui/dist/footer.js` wrapped in `<ThemeProvider theme="dark">`.

---

## Page Sections

### 1. HeaderSection (Hero)

**File:** `static/js/page/index/header-section/`

- Large heading: *"A modern programming language that makes developers happier"*
- Two buttons: "Get started" (primary) + "Why Kotlin" (outline), with 16px gap
- JetBrains logo + attribution text ("Developed by JetBrains & Open-source Contributors")
- 4 feature cards in a 12-column grid (`kto-col-3`, collapses to `kto-col-6` on md, `kto-col-12` on sm)
- **Mobile behavior:** On `window.innerWidth < 768`, only the first 2 cards are shown
- Cards use `@rescui/card` with `theme="dark"`, `mode="classic"`, `isClickable=true`
- Footer links: "Multiplatform for Other Platforms" and "Data Science"
- Background: transparent (inherits dark from parent)
- Padding: 96px top

**Cards data:**

| Title                  | Description                                                 | Icon          |
|------------------------|-------------------------------------------------------------|---------------|
| Multiplatform Mobile   | Share the logic of your Android and iOS apps while keeping UX native | mobile.svg   |
| Server-side            | Modern development experience with familiar JVM technology  | server-side.svg |
| Web Frontend           | Extend your projects to web                                 | web.svg       |
| Android                | Recommended by Google for building Android apps             | android.svg   |

### 2. LatestFromKotlinSection

**File:** `static/js/page/index/latest-from-kotlin-section/`

- Heading: *"Latest from Kotlin"* (`rs-h1`)
- Featured banner image with responsive `<picture>` (mobile variant at ≤537px)
- 4 news items in a grid (`kto-col-3`, md: `kto-col-6`, sm: `kto-col-12`) with tag labels and external links
- Centered "Kotlin blog" button (outline, links to blog.jetbrains.com/kotlin/)
- Background: transparent
- Padding: 96px top

### 3. WhyKotlinSection

**File:** `static/js/page/index/why-kotlin-section/`

Wrapped in `<ThemeProvider theme="light">`.

#### ProgrammingLanguage Sub-component

**File:** `static/js/page/index/why-kotlin-section/programming-language/`

- Heading: *"Modern, concise and safe programming language"*
- "Get started" button (outline)
- **Tabbed code examples** using `@rescui/tab-list` with 5 tabs:
  - Concise — data classes, singletons, top-level functions
  - Safe — nullability, smart casts
  - Expressive — destructuring, scope functions
  - Interoperable — Spring Boot integration
  - Multiplatform — expect/actual declarations
- **Initial tab is randomly selected** (`Math.floor(Math.random() * tabs.length)`)
- Syntax highlighting via `highlight.js` (Kotlin language, GitHub theme)
- Highlighting uses `document.createElement('code')` + `hljs.highlightBlock()` to produce HTML
- Code block styling: `#f5f5f5` background, 24px padding, `JetBrains Mono` font, 14px/24px
- Layout: 4-column text + 8-column code (12 each on md)

#### Feature Sections (3 items)

Each section has a 4/8 column split (text + media):

| Title                                              | Media    | Button                           |
|----------------------------------------------------|----------|----------------------------------|
| A productive way to write server-side applications | YouTube (`8xAH7RU0Y44`) | Learn more → /lp/server-side/ |
| Cross-platform layer for native applications       | Image (`multiplatform.svg`) | Learn about Kotlin Multiplatform → /docs/multiplatform.html |
| Big, friendly and helpful community                | YouTube (`JGvk4M0Rfxo`) | Join the community → /community/ |

YouTube embeds use responsive 16:9 aspect ratio (padding-bottom: 56.25%).

### 4. UsageSection (Testimonials)

**File:** `static/js/page/index/usage-section/`

Wrapped in `<ThemeProvider theme="light">`.

- Heading: *"Kotlin Usage Highlights"* (`rs-hero`)
- **Sort toggle button** — switches between default order and alphabetical (A-Z)
- Sort preference persisted to `localStorage` key `kotlin-testimonials-order`
- 6 company cards in a grid (`kto-col-4`, md: `kto-col-6`, sm: `kto-col-12`)
- Cards use `@rescui/card` with `theme="light"`, fixed height (192px desktop, 160px mobile)
- Company logos: 48px height, object-fit: contain, left-aligned
- Spring logo has special padding (10px vertical)
- Background: white

**Testimonials:**

| Company   | Quote summary                                         |
|-----------|-------------------------------------------------------|
| Gradle    | Introducing Kotlin for build scripts                  |
| Corda     | Distributed ledger platform built entirely in Kotlin  |
| Evernote  | Integrated Kotlin into Android client                 |
| Coursera  | Android app partially written in Kotlin               |
| Spring    | Uses Kotlin for more concise APIs                     |
| Atlassian | All new Trello Android code in Kotlin                 |

### 5. StartSection (CTA)

**File:** `static/js/page/index/start-section/`

Wrapped in `<ThemeProvider theme="dark">`.

- Subheading: *"How about to try?"* (`rs-text-2`)
- Heading: *"Start using Kotlin today! Build your first app in your favorite IDE"* (`rs-hero`, 10-column span)
- "Get started" button with `mode="rock"` (special purple style)
- Background: `#7f52ff` with radial gradient (`#EF4857` → `#DE4970` → `#B44DB0` → `#7F52FF`)
- Padding: 96px top and bottom

---

## Shared Layout Components

**File:** `static/js/components/layout/`

### Container

```jsx
<div className="kto-layout-container">{children}</div>
```

| Breakpoint | Max Width | Horizontal Padding |
|------------|-----------|-------------------|
| Default    | 1276px    | 22px              |
| ≤1276px    | 996px     | 22px              |
| ≤1000px    | 100%      | 22px              |
| ≤640px     | 100%      | 16px              |

### Section

```jsx
<section className={"kto-layout-section " + className}>{children}</section>
```

Default styles: white background, 96px bottom padding, 1px top padding (for margin collapse prevention).

---

## Grid System

**File:** `static/css/grid.scss`

A 12-column CSS Grid system with desktop-first responsive breakpoints:

```
.kto-grid                → display: grid; grid-template-columns: repeat(12, 1fr)
.kto-grid-gap-{4|8|16|32|48}  → gap utilities
.kto-col-{1..12}         → grid-column: span N (desktop default)
.kto-col-lg-{1..12}      → ≤1276px
.kto-col-md-{1..12}      → ≤1000px
.kto-col-sm-{1..12}      → ≤640px
```

Offset (margin-top) utilities:

```
.kto-offset-top-{4|8|16|32|48|64|96}        → desktop default
.kto-offset-top-lg-{4|8|16|32|48|64|96}     → ≤1276px
.kto-offset-top-md-{4|8|16|32|48|64|96}     → ≤1000px
.kto-offset-top-sm-{4|8|16|32|48|64|96}     → ≤640px
```

---

## Styling

### CSS Architecture

Compiled via `styles-v2.scss`:

```
styles-v2.scss
├── reset.scss           ← Normalize.css (2012) + adaptive utility mixin
└── fonts.scss
    ├── config/_font.scss   ← Font family variables
    ├── Google Fonts: Open Sans (300-700), Droid Sans Mono
    ├── Custom: GraublauSans Bold, GraublauSlab Regular/Semibold
    └── fonts/jetbrains-mono.scss  ← JetBrains Mono (400-800, normal+italic)
```

Additional styles are imported per-component via SCSS files co-located with each section.

### Font Families

```scss
$font-family-sans-serif: 'Open Sans', Helvetica, Arial, sans-serif;
$font-family-serif: 'GraublauSlab Regular', Georgia, serif;
$font-family-mono: 'Liberation Mono', Consolas, Menlo, Courier, monospace;
```

### CSS Custom Properties (base.scss)

```css
:root {
  --rs-color-primary-light-theme: var(--ktl-color-primary-light-theme);
  --rs-color-primary-t-dim-light-theme: rgba(127, 82, 255, 0.8);
  --rs-font-family-ui: var(--ktl-font-family-inter);
}
```

These override `@rescui` component library defaults to match the Kotlin brand purple (`#7F52FF`).

### Responsive Breakpoints

| Name    | Max Width | Usage                |
|---------|-----------|----------------------|
| Desktop | default   | Base styles          |
| lg      | 1276px    | Large tablets        |
| md      | 1000px    | Tablets/small laptop |
| sm      | 640px     | Mobile               |

---

## Dependencies

### UI Component Libraries

| Package                              | Version | Usage                                      |
|--------------------------------------|---------|--------------------------------------------|
| `@rescui/button`                     | 0.4.0   | CTA and action buttons                     |
| `@rescui/card`                       | 0.3.0   | Feature cards and testimonial cards        |
| `@rescui/tab-list`                   | 0.3.0   | Tabbed code examples in Why Kotlin section |
| `@rescui/typography`                 | 0.3.0   | Text style hooks (`useTextStyles`)         |
| `@rescui/ui-contexts`               | 0.1.3   | `ThemeProvider` for light/dark themes      |
| `@rescui/icons`                      | 0.3.0   | Icon components                            |
| `@rescui/colors`                     | 0.0.4   | Color tokens                               |
| `@jetbrains/kotlin-web-site-ui`     | 3.1.0   | Global header and footer components        |

### Core Libraries

| Package          | Version | Usage                              |
|------------------|---------|------------------------------------|
| `react`          | 17.0.2  | UI framework                       |
| `react-dom`      | 17.0.2  | DOM rendering via `ReactDOM.render`|
| `highlight.js`   | 10.5.0  | Kotlin syntax highlighting         |
| `classnames`     | —       | Conditional CSS class joining      |
| `jquery`         | 3.5.0   | Auto-provided via Webpack ProvidePlugin |

### Build Tools

| Package               | Version | Usage                                   |
|-----------------------|---------|-----------------------------------------|
| `webpack`             | 5.40.0  | Module bundler                          |
| `webpack-cli`         | 4.7.2   | CLI for webpack                         |
| `webpack-dev-server`  | 4.3.1   | Dev server with HMR and proxy           |
| `babel-loader`        | 8.2.3   | JS transpilation                        |
| `@jetbrains/babel-preset-jetbrains` | 2.3.1 | Babel preset with corejs 3    |
| `node-sass`           | 7.0.1   | SCSS compilation                        |
| `sass-loader`         | 12.1.0  | Webpack SCSS loader                     |
| `css-loader`          | 5.2.6   | CSS module loading                      |
| `postcss-loader`      | 6.1.1   | PostCSS processing                      |
| `autoprefixer`        | 10.3.2  | Vendor prefix automation                |
| `mini-css-extract-plugin` | 1.6.1 | CSS extraction into separate files    |
| `svgo-loader`         | 3.0.0   | SVG optimization                        |
| `url-loader`          | 4.0.0   | Inline small assets as data URIs        |

---

## Interactive Features

1. **Tab switching** — ProgrammingLanguage component uses `@rescui/tab-list` with `useState` to switch between 5 Kotlin code examples
2. **Testimonial sorting** — UsageSection toggles between default and alphabetical order, persisted to `localStorage`
3. **Mobile card hiding** — HeaderSection shows only 2 of 4 cards on viewports < 768px wide (uses `window.innerWidth`)
4. **Syntax highlighting** — `highlight.js` highlights Kotlin code using `document.createElement` + `hljs.highlightBlock()`

### SSR Compatibility Notes

The following patterns in the legacy app use browser-only APIs and are **not SSR-compatible**:

| Pattern                         | Location              | API Used                |
|---------------------------------|-----------------------|-------------------------|
| Mobile card detection           | HeaderSection         | `window.innerWidth`     |
| Syntax highlighting             | ProgrammingLanguage   | `document.createElement`, `hljs.highlightBlock` |
| Sort preference persistence     | UsageSection          | `localStorage`          |
| Random initial tab              | ProgrammingLanguage   | `Math.random()` (non-deterministic on server) |
| KTL component hydration         | common.js             | `document.createNodeIterator` |

---

## Docker Setup

### Development (docker-compose.yml)

Two services:

1. **website** (Python 3.6 + Node 16): Flask server on port 8080, serves templates and assets
2. **frontend** (Node 16): Webpack dev server on port 9000, proxies to Flask, provides HMR

### Dockerfile (Backend)

- Base: Python 3.6
- Installs Node 16 (nodesource), Ruby + Kramdown 1.14.0
- Installs Python deps via `requirements.txt` and Node deps via Yarn

### Dockerfile.frontend

- Base: Node 16
- Runs `yarn install` and `yarn start` (webpack serve)

---

## File Structure

```
legacy/
├── kotlin-website.py                  # Flask app entry point
├── mysettings.py                      # Flask configuration
├── webpack.config.js                  # Webpack configuration (3 entry points)
├── .babelrc                           # Babel config (@jetbrains preset)
├── package.json                       # Node dependencies
├── docker-compose.yml                 # Two-service dev setup
├── Dockerfile                         # Python backend image
├── Dockerfile.frontend                # Node frontend image
│
├── data/
│   ├── _nav.yml                       # Navigation structure
│   ├── releases.yml                   # Kotlin release info
│   ├── last-news.yml                  # Latest blog posts
│   └── testimonials.yml               # Company testimonials
│
├── templates/
│   ├── base.html                      # Root template (head, GTM, scripts)
│   ├── inc/head.html                  # Meta tags, favicons, social tags
│   └── pages/index.html               # Homepage (sets theme, mounts React)
│
├── src/
│   ├── navigation.py                  # Nav processing with active state
│   ├── externals.py                   # External includes (legacy, unused)
│   └── ktl_components.py             # Jinja2 extension for SSR React components
│
├── static/
│   ├── css/
│   │   ├── styles-v2.scss             # Main entry (imports reset + fonts)
│   │   ├── reset.scss                 # Normalize.css
│   │   ├── fonts.scss                 # Font imports (Google, custom, JetBrains Mono)
│   │   ├── grid.scss                  # 12-column responsive grid system
│   │   ├── base.scss                  # Global typography, CSS custom properties
│   │   ├── config/_font.scss          # Font family SCSS variables
│   │   └── util/_adaptive.scss        # Retina media query mixin
│   │
│   └── js/
│       ├── page/
│       │   ├── common.js              # Global init (polyfills, OS detection, KTL init)
│       │   └── index/
│       │       ├── index.js           # React app entry (ThemeProvider + all sections)
│       │       ├── index.scss         # Page-level styles (.overview-page)
│       │       ├── header-section/    # Hero section (heading, buttons, cards)
│       │       ├── latest-from-kotlin-section/  # News section
│       │       ├── why-kotlin-section/          # Features + code tabs
│       │       │   └── programming-language/    # Tabbed code examples
│       │       ├── usage-section/     # Testimonials with sorting
│       │       └── start-section/     # Final CTA with gradient
│       │
│       ├── components/
│       │   └── layout/                # Container + Section wrapper components
│       │
│       └── ktl-component/
│           ├── index.js               # HTML comment parser + React hydration
│           ├── header/index.jsx       # Wraps @jetbrains/kotlin-web-site-ui header
│           └── footer/index.jsx       # Wraps @jetbrains/kotlin-web-site-ui footer
│
└── assets/
    ├── jetbrains-logo.svg
    ├── fonts/                         # Custom fonts (Inter, GraublauSlab, JetBrains Mono, etc.)
    └── images/                        # Favicons, banners, social images, multiplatform.svg
```
