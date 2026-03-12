import { ORIGIN } from "~config/index";

export function loader() {
  const text = `User-agent: *
Allow: /

Host: kotlinlang.org

Sitemap: ${ORIGIN}/sitemap.xml`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
