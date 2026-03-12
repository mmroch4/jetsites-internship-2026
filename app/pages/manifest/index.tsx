export function loader() {
  const manifest = {
    name: "Kotlin Programming Language",
    short_name: "Kotlin",
    description:
      "Kotlin is a concise and multiplatform programming language by JetBrains.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#7F52FF",
    icons: [
      {
        src: "/assets/images/favicon.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
      {
        src: "/assets/images/apple-touch-icon-72x72.png",
        type: "image/png",
        sizes: "72x72",
      },
      {
        src: "/assets/images/apple-touch-icon-114x114.png",
        type: "image/png",
        sizes: "114x114",
      },
      {
        src: "/assets/images/apple-touch-icon-144x144.png",
        type: "image/png",
        sizes: "144x144",
      },
    ],
  };

  return Response.json(manifest, {
    headers: {
      "Cache-Control": "public, max-age=86400",
    },
  });
}
