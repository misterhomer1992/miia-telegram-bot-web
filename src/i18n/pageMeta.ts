import type { MetaDescriptor, MetaFunction } from "react-router";
import { SITE_URL } from "~/lib/constants";
import { resources, supportedLanguages, type Locale } from "./config";
import { localeFromRouteId, localizedPath } from "./route";

const OG_LOCALES: Record<Locale, string> = { en: "en_US", uk: "uk_UA", pl: "pl_PL" };

/** Title, description, canonical link and `hreflang` alternates of the page at `/<slug>`. */
export function headTags(
  slug: string,
  locale: Locale,
  title: string,
  description: string,
): MetaDescriptor[] {
  const href = (lang: Locale) => `${SITE_URL}${localizedPath(`/${slug}`, lang)}`;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: href(locale) },
    ...supportedLanguages.map((lang) => ({
      tagName: "link",
      rel: "alternate",
      hrefLang: lang,
      href: href(lang),
    })),
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: href("en") },
  ];
}

/** `headTags` plus the social preview tags: what every indexable page has. */
export function indexableTags(
  slug: string,
  locale: Locale,
  title: string,
  description: string,
): MetaDescriptor[] {
  const url = `${SITE_URL}${localizedPath(`/${slug}`, locale)}`;
  const image = `${SITE_URL}/og-${locale}-2.png`;
  return [
    ...headTags(slug, locale, title, description),
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: title },
    { property: "og:locale", content: OG_LOCALES[locale] },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

/** The `meta` export of a page whose head text is in the locale files. */
export function pageMeta(key: "contact" | "changelog"): MetaFunction {
  return ({ matches }) => {
    const locale = localeFromRouteId(matches[matches.length - 1]?.id ?? "");
    const { title, description } = resources[locale].translation.pages[key].meta;
    return indexableTags(key, locale, title, description);
  };
}
