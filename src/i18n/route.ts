import type { Locale } from "./config";

export function localeFromRouteId(id: string): Locale {
  if (id.endsWith("-uk")) return "uk";
  if (id.endsWith("-pl")) return "pl";
  return "en";
}

/** The same page in another language: `/uk/terms` in Polish is `/pl/terms`. */
export function localizedPath(pathname: string, locale: Locale): string {
  const page = pathname.replace(/^\/(uk|pl)(?=\/|$)/, "").replace(/\/+$/, "");
  return locale === "en" ? page || "/" : `/${locale}${page}`;
}
