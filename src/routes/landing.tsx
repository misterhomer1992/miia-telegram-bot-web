import { useEffect } from "react";
import { useMatches, useLocation } from "react-router";
import { pageview } from "~/lib/analytics";
import type { MetaFunction } from "react-router";
import { setupI18n, resources } from "~/i18n/config";
import { SITE_URL } from "~/lib/constants";
import { ArtSprite } from "~/components/ArtSprite/ArtSprite";
import { indexableTags } from "~/i18n/pageMeta";
import { localeFromRouteId } from "~/i18n/route";
import { Chats } from "~/sections/Chats/Chats";
import { Closing } from "~/sections/Closing/Closing";
import { Extras } from "~/sections/Extras/Extras";
import { Footer } from "~/sections/Footer/Footer";
import { Makes } from "~/sections/Makes/Makes";
import { Nav } from "~/sections/Nav/Nav";
import { Prices } from "~/sections/Prices/Prices";
import { Questions } from "~/sections/Questions/Questions";
import { Reads } from "~/sections/Reads/Reads";
import { Room } from "~/sections/Room/Room";
import { Spread } from "~/sections/Spread/Spread";
import { Start } from "~/sections/Start/Start";

export const meta: MetaFunction = (args) => {
  const id = args.matches[args.matches.length - 1]?.id ?? "";
  const locale = localeFromRouteId(id);
  const { title, description } = resources[locale].translation.meta;

  return [
    ...indexableTags("", locale, title, description),
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Miia",
        url: SITE_URL,
        inLanguage: locale,
      },
    },
  ];
};

export default function Landing() {
  const matches = useMatches();
  const routeMatch = matches[matches.length - 1];
  const locale = localeFromRouteId(routeMatch?.id ?? "");

  // Sync init so prerendered HTML contains the correct language
  setupI18n(locale);

  useEffect(() => {
    setupI18n(locale);
  }, [locale]);

  const location = useLocation();
  useEffect(() => {
    pageview(location.pathname, locale);
  }, [location.pathname, locale]);

  return (
    <>
      <ArtSprite />
      <Nav />
      <main id="content">
        <Room />
        <Makes />
        <Spread />
        <Extras />
        <Reads />
        <Chats />
        <Start />
        <Prices />
        <Questions />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
