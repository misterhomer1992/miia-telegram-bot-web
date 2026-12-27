import { setupI18n } from "~/i18n/config";
import { pageMeta } from "~/i18n/pageMeta";
import { useRouteLocale } from "~/i18n/useRouteLocale";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import { PageLayout } from "~/sections/PageLayout/PageLayout";
import layout from "~/sections/PageLayout/PageLayout.module.css";
import styles from "./changelog.module.css";

export const meta = pageMeta("changelog");

type Entry = { date: string; dateLabel: string; title: string; body: string; items: string[] };

export default function Changelog() {
  setupI18n(useRouteLocale());

  const { t } = useT();
  const entries = t("pages.changelog.entries", { returnObjects: true }) as Entry[];
  return (
    <PageLayout title={t("pages.changelog.title")} lede={t("pages.changelog.lede")} prop="parrot">
      <ol className={cx(styles, "wrap log")}>
        {entries.map((entry) => (
          <li className={styles.entry} key={entry.date}>
            <time className={styles.when} dateTime={entry.date}>
              {entry.dateLabel}
            </time>
            <div className={`${layout.prose} ${styles.body}`}>
              <h2>{entry.title}</h2>
              <p>{entry.body}</p>
              {entry.items.length > 0 ? (
                <ul className="dots">
                  {entry.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </PageLayout>
  );
}
