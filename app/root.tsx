import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./styles/globals.css";
import { GTMScript } from "./components/google-tag-manager/script";
import { GTMNoScript } from "./components/google-tag-manager/no-script";
import { GTMPageTracker } from "./components/google-tag-manager/page-tracker";
import { UserAgentInfo } from "./components/user-agent-info";
import { ORIGIN } from "~config/index";

export const links: Route.LinksFunction = () => {
  return [
    { rel: "dns-prefetch", href: "https://fonts.googleapis.com" },
    {
      rel: "preconnect",
      href: "https://fonts.gstatic.com",
      crossOrigin: "anonymous",
    },
    {
      rel: "dns-prefetch",
      href: "https://fonts.gstatic.com",
      crossOrigin: "anonymous",
    },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
    },
    {
      rel: "dns-prefetch",
      href: "https://resources.jetbrains.com",
    },
    {
      rel: "preload",
      href: "/assets/fonts/JetBrainsMono/JetBrainsMono-Regular.woff2",
      as: "font",
      crossOrigin: "anonymous",
    },
    {
      rel: "preload",
      href: "/assets/fonts/JetBrainsMono/JetBrainsMono-Bold.woff2",
      as: "font",
      crossOrigin: "anonymous",
    },
    {
      rel: "preload",
      href: "/assets/fonts/JetBrainsMono/JetBrainsMono-Italic.woff2",
      as: "font",
      crossOrigin: "anonymous",
    },
    {
      rel: "icon",
      href: "/assets/images/favicon.svg",
      type: "image/svg+xml",
    },
    {
      rel: "alternate icon",
      href: "/assets/images/favicon.ico",
    },
    {
      rel: "apple-touch-icon",
      href: "/assets/images/apple-touch-icon.png",
    },
    {
      rel: "apple-touch-icon",
      sizes: "72x72",
      href: "/assets/images/apple-touch-icon-72x72.png",
    },
    {
      rel: "apple-touch-icon",
      sizes: "114x114",
      href: "/assets/images/apple-touch-icon-114x114.png",
    },
    {
      rel: "apple-touch-icon",
      sizes: "144x144",
      href: "/assets/images/apple-touch-icon-144x144.png",
    },
    { rel: "manifest", href: "/manifest.json" },
  ];
};

export const meta: Route.MetaFunction = () => {
  return [
    {
      title: "Kotlin Programming Language",
    },
    {
      name: "description",
      content:
        "Kotlin is a concise and multiplatform programming language by JetBrains. Enjoy coding and build server-side, mobile, web, and desktop applications efficiently.",
    },
    {
      property: "og:title",
      content: "Kotlin Programming Language",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: `${ORIGIN}/`,
    },
    {
      property: "og:image",
      content: `${ORIGIN}/assets/images/open-graph/general.png`,
    },
    {
      property: "og:description",
      content:
        "Kotlin is a concise and multiplatform programming language by JetBrains. Enjoy coding and build server-side, mobile, web, and desktop applications efficiently.",
    },
    {
      property: "og:site_name",
      content: "Kotlin",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:site",
      content: "@kotlin",
    },
    {
      name: "twitter:title",
      content: "Kotlin Programming Language",
    },
    {
      name: "twitter:description",
      content:
        "Kotlin is a concise and multiplatform programming language by JetBrains. Enjoy coding and build server-side, mobile, web, and desktop applications efficiently.",
    },
    {
      name: "twitter:image",
      content: `${ORIGIN}/assets/images/twitter/general.png`,
    },
    {
      name: "twitter:url",
      content: `${ORIGIN}/`,
    },
  ];
};

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />

        <GTMScript />
      </head>

      <body className="bg-white scroll-smooth">
        <GTMNoScript />
        <GTMPageTracker />
        <UserAgentInfo />
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
