# AI Usage

This document describes how AI was used during this migration project, in the interest of full transparency. The model used was **Claude Opus 4.6**. My workflow was a mixed approach — depending on the task, I used AI conversationally, for code generation, or for review and refinement. All AI-generated code was reviewed and understood before being integrated. Architecture decisions, component development, and the overall project structure were done independently.

## Tasks Where AI Was Used

### 1. Project Documentation

AI helped structure and write the project documentation files (README.md, LEGACY.md, AI_USAGE.md). I provided the content, context, and decisions behind the project; AI helped organize that information into clear, well-structured documents. This was a good fit for AI since technical writing benefits from a second pass on structure and clarity.

### 2. Legacy CSS Analysis & Tailwind Conversion

AI analyzed the legacy SCSS files and helped convert and translate those styles into Tailwind CSS. I studied both the kotlin-web-site GitHub repository and the running legacy application to understand the existing styling, then used AI to accelerate the mechanical work of mapping SCSS patterns to Tailwind utility classes. The volume of style rules made this a practical use of AI — the translation is repetitive but needs to be accurate.

### 3. highlight.js Theme Customization

I identified the color values myself by inspecting the legacy application's code highlighting. AI then helped write and format the CSS file for the custom highlight.js theme based on those colors. The creative decision of which colors to use was mine; AI handled the boilerplate of structuring them into a proper highlight.js theme file.

### 4. Docker Build Scripts

AI helped create the Dockerfile and compose.yml for the project. I specified the requirements and architecture; AI generated the initial configuration files which I then reviewed and adjusted. Dockerfiles follow well-known patterns, making them a good candidate for AI-assisted generation.

### 5. SSR Crash Debugging (ResizeObserver)

I encountered the ResizeObserver SSR crash during development and identified it as the problem. I then used AI to trace through the `@react-hook/resize-observer` source code and understand the full root cause chain — why it crashed in a server-side rendering context and how the library's internals led to the failure. The debugging instinct was mine; AI helped with the deep source code analysis.

### 6. Legacy Application Analysis (LEGACY.md)

I studied the legacy Kotlin website application first to build my own understanding of its architecture, routing, and templating. I then used AI to help write up that understanding as a structured document (LEGACY.md). The analysis and insights came from my own exploration; AI helped turn working notes into a coherent reference document.

### 7. Google Tag Manager Type Definitions

I used AI to research the different possible GTM dataLayer event types and then convert them into TypeScript type definitions. This gave the project type safety around analytics events. AI was useful here for cataloguing the range of possible event shapes, which is tedious to do manually from documentation.

### 8. Code Review & Refactoring

Throughout the project, I used AI to review and refactor code I had already written. This served as a second pair of eyes — catching issues, suggesting improvements, and helping maintain code quality. The original implementations were mine; AI provided feedback that I evaluated and selectively applied.
