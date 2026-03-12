import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

const STUB_ID = "\0ssr-resize-observer-stub";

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

export default defineConfig({
  define: {
    global: "globalThis",
  },
  plugins: [
    ssrResizeObserverStub(),
    tailwindcss(),
    reactRouter(),
    tsconfigPaths(),
  ],
  ssr: {
    noExternal: [/@rescui\//, /@jetbrains\//, /@react-hook\//],
  },
});
