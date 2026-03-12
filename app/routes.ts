import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("pages/home/index.tsx"),
  route("robots.txt", "pages/robots/index.tsx"),
  route("sitemap.xml", "pages/sitemap/index.tsx"),
  route("manifest.json", "pages/manifest/index.tsx"),
] satisfies RouteConfig;
