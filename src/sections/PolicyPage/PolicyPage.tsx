import { RichText } from "~/components/RichText/RichText";
import type { Policy } from "~/i18n/policies";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import { PageLayout } from "~/sections/PageLayout/PageLayout";
import layout from "~/sections/PageLayout/PageLayout.module.css";
import styles from "./PolicyPage.module.css";

type Props = { policy: Policy; prop: "keys" | "book" | "jar" };

export function PolicyPage({ policy, prop }: Props) {
  const { t } = useT();
  const contents = (
    <ul>
      {policy.sections.map((section) => (
        <li key={section.id}>
          <a href={`#${section.id}`}>{section.heading}</a>
        </li>
      ))}
    </ul>
  );
  return (
    <PageLayout title={policy.title} lede={policy.lede} updated={policy.updated} prop={prop}>
      <div className={cx(styles, "wrap doc-in")}>
        <details className={styles["toc-m"]}>
          <summary>
            {t("pages.contents")}
            <svg
              width="16"
              height="10"
              viewBox="0 0 16 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m2 2 6 6 6-6" />
            </svg>
          </summary>
          {contents}
        </details>
        <nav className={styles.toc} aria-label={t("pages.contents")}>
          <p aria-hidden="true">{t("pages.contents")}</p>
          {contents}
        </nav>
        <div className={layout.prose}>
          {policy.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph, i) => (
                <p key={i}>
                  <RichText text={paragraph} />
                </p>
              ))}
              {section.list ? (
                <ul className="dots">
                  {section.list.map((item, i) => (
                    <li key={i}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
