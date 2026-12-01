// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { resolve } from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";

// Vite hands plugins a forward-slash `root` even on Windows, but mcp-js compares
// it against backslash paths from `path.resolve`, so `vite dev` crashes on Windows
// with `routesDir "src/routes" must resolve under ...`. Give it a native path.
function windowsSafeMcpPlugin(): Plugin {
  const plugin = mcpPlugin() as Plugin;
  const original = plugin.configResolved;
  if (typeof original === "function") {
    plugin.configResolved = function (config: ResolvedConfig) {
      return original.call(this, { ...config, root: resolve(config.root) });
    };
  }
  return plugin;
}

export default defineConfig({
  plugins: [windowsSafeMcpPlugin()],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
