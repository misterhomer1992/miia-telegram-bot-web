import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { supportedLanguages, type Locale } from "~/i18n/config";
import { localizedPath } from "~/i18n/route";
import { useRouteLocale } from "~/i18n/useRouteLocale";
import { useT } from "~/i18n/useT";
import { rememberLocale } from "./rememberLocale";
import styles from "./LangSwitcher.module.css";

const CODES: Record<Locale, string> = { en: "EN", uk: "UA", pl: "PL" };

export function LangSwitcher() {
  const { t } = useT();
  const current = useRouteLocale();
  const { pathname } = useLocation();
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const menu = ref.current;
      if (menu && !menu.contains(e.target as Node)) menu.open = false;
    }
    function onKeyDown(e: KeyboardEvent) {
      const menu = ref.current;
      if (e.key !== "Escape" || !menu?.open) return;
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details className={styles.lang} ref={ref}>
      <summary>
        <span className="vh">{t("nav.language")}: </span>
        <span>{CODES[current]}</span>
        <svg
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M1.5 1.5 6 6l4.5-4.5" />
        </svg>
      </summary>
      <ul>
        {supportedLanguages.map((locale) => (
          <li key={locale}>
            <Link
              to={localizedPath(pathname, locale)}
              lang={locale}
              hrefLang={locale}
              aria-current={locale === current ? "true" : undefined}
              onClick={() => {
                rememberLocale(locale);
                if (ref.current) ref.current.open = false;
              }}
            >
              {t(`lang.${locale}`)}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
