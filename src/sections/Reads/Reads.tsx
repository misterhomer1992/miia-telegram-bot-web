import coat from "~/art/coat.svg?raw";
import { You } from "~/components/You";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import styles from "./Reads.module.css";

export function Reads() {
  const { t } = useT();
  const items = t("reads.items", { returnObjects: true });
  return (
    <section className={cx(styles, "section reads")} aria-labelledby="reads-title">
      <div className="wrap">
        <h2 id="reads-title">{t("reads.title")}</h2>
        <p className="lede">{t("reads.lede")}</p>
        <div className={styles["reads-grid"]}>
          <div>
            <You>{t("reads.ask")}</You>
            <figure className={styles.photo}>
              <div
                role="img"
                aria-label={t("reads.photoAlt")}
                dangerouslySetInnerHTML={{ __html: coat }}
              />
              <figcaption>{t("reads.reply")}</figcaption>
            </figure>
          </div>
          <ul className={styles["reads-list"]}>
            {items.map(({ title, body }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
