import type { MetaFunction } from "react-router";
import { ArtSprite } from "~/components/ArtSprite/ArtSprite";
import { resources, setupI18n } from "~/i18n/config";
import { headTags } from "~/i18n/pageMeta";
import { localeFromRouteId } from "~/i18n/route";
import { useRouteLocale } from "~/i18n/useRouteLocale";
import { Footer } from "~/sections/Footer/Footer";
import { Nav } from "~/sections/Nav/Nav";
import { PaymentSuccess } from "~/sections/PaymentSuccess/PaymentSuccess";

export const meta: MetaFunction = ({ matches }) => {
  const locale = localeFromRouteId(matches[matches.length - 1]?.id ?? "");
  const { title, description } = resources[locale].translation.success.meta;
  return [
    ...headTags("success-url", locale, title, description),
    // Transactional page reached only after checkout — keep it out of search.
    { name: "robots", content: "noindex" },
    // Keeps the checkout_id in this address out of the next page's referrer.
    { name: "referrer", content: "no-referrer" },
  ];
};

export default function SuccessUrl() {
  setupI18n(useRouteLocale());

  return (
    <>
      <ArtSprite />
      <Nav />
      <main id="content">
        <PaymentSuccess />
      </main>
      <Footer />
    </>
  );
}
