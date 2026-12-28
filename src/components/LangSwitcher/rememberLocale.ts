import type { Locale } from "~/i18n/config";
import { event } from "~/lib/analytics";

/** Without the stored choice, the start page would redirect back to the browser's language. */
export function rememberLocale(locale: Locale) {
  try {
    localStorage.setItem("miia.lang", locale);
  } catch {
    // storage unavailable
  }
  event("lang_switch", { to: locale });
}
