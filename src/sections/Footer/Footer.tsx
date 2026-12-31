import { Link, useLocation } from "react-router";
import { rememberLocale } from "~/components/LangSwitcher/rememberLocale";
import { supportedLanguages } from "~/i18n/config";
import { localizedPath } from "~/i18n/route";
import { useRouteLocale } from "~/i18n/useRouteLocale";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import styles from "./Footer.module.css";

const PAGES = [
  ["privacy", "/privacy"],
  ["terms", "/terms"],
  ["refunds", "/refund"],
  ["contact", "/contact"],
  ["changelog", "/changelog"],
] as const;

export function Footer() {
  const { t } = useT();
  const locale = useRouteLocale();
  const { pathname } = useLocation();
  return (
    <footer className={styles.foot}>
      <div className="wrap">
        <div className={styles["foot-top"]}>
          <div>
            <Link className="mark" to={localizedPath("/", locale)} aria-label={t("nav.home")}>
              <svg viewBox="0 0 300 114" aria-hidden="true">
                <use href="#miia-mark" />
              </svg>
            </Link>
            <p className={styles["foot-about"]}>{t("footer.about")}</p>
          </div>
          <nav className={styles["foot-links"]} aria-label={t("footer.navLabel")}>
            {PAGES.map(([key, path]) => (
              <Link key={key} to={localizedPath(path, locale)}>
                {t(`footer.links.${key}`)}
              </Link>
            ))}
          </nav>
          <dl className={styles["foot-small"]}>
            <dt>{t("footer.supportLabel")}</dt>
            <dd>
              <a href="mailto:marius.chik@icloud.com">marius.chik@icloud.com</a>{" "}
              <a href="https://t.me/mariuschik" target="_blank" rel="noopener noreferrer">
                @mariuschik
              </a>
            </dd>
            <dt>{t("footer.languageLabel")}</dt>
            <dd>
              {supportedLanguages.map((lang) => [
                <Link
                  key={lang}
                  to={localizedPath(pathname, lang)}
                  lang={lang}
                  hrefLang={lang}
                  onClick={() => rememberLocale(lang)}
                >
                  {t(`lang.${lang}`)}
                </Link>,
                " ",
              ])}
            </dd>
          </dl>
        </div>
        <div className={cx(styles, "foot-end")}>
          <p>{t("footer.adults")}</p>
          <p>{t("footer.notAffiliated")}</p>
          <p>{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
