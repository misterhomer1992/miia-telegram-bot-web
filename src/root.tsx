import { Links, Meta, Outlet, Scripts, ScrollRestoration, useMatches } from "react-router";
import type { LinksFunction } from "react-router";

import fontsHref from "./styles/fonts.css?url";
import tokensHref from "./styles/tokens.css?url";
import baseHref from "./styles/base.css?url";
import artHref from "./styles/art.css?url";

import { localeFromRouteId } from "./i18n/route";
import { themeScript, langRedirectScript } from "./lib/inline-scripts";

export const links: LinksFunction = () => [
  { rel: "icon", href: "/miia-icon.svg", type: "image/svg+xml" },
  { rel: "stylesheet", href: fontsHref },
  { rel: "stylesheet", href: tokensHref },
  { rel: "stylesheet", href: baseHref },
  { rel: "stylesheet", href: artHref },
];

export default function Root() {
  const matches = useMatches();
  const id = matches[matches.length - 1]?.id ?? "";
  const lang = localeFromRouteId(id);

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#cfe3b4" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#20433d" />
        {(lang === "uk" ? ["latin", "cyrillic"] : ["latin"]).map((subset) => (
          <link
            key={subset}
            rel="preload"
            href={`/fonts/commissioner-display-800-${subset}.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: langRedirectScript }} />
      </head>
      <body>
        <Outlet />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
