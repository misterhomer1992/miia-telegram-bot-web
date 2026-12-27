import { Link } from "react-router";
import { localizedPath } from "~/i18n/route";
import { useRouteLocale } from "~/i18n/useRouteLocale";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import styles from "./Questions.module.css";

export function Questions() {
  const { t } = useT();
  const locale = useRouteLocale();
  const items = t("faq.items", { returnObjects: true }) as Array<{
    q: string;
    a: string;
    link?: { label: string; to: string };
  }>;
  return (
    <section className={cx(styles, "section faq")} id="questions" aria-labelledby="faq-title">
      <div className={cx(styles, "wrap faq-grid")}>
        <h2 id="faq-title">{t("faq.title")}</h2>
        <div>
          {items.map(({ q, a, link }, i) => (
            <details key={q} open={i === 0}>
              <summary>
                {q}
                <svg
                  width="20"
                  height="12"
                  viewBox="0 0 20 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m2 2 8 8 8-8" />
                </svg>
              </summary>
              <div className={styles.a}>
                <p>{a}</p>
                {link && (
                  <Link className="link" to={localizedPath(link.to, locale)}>
                    {link.label}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
