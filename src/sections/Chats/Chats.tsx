import { You } from "~/components/You";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import styles from "./Chats.module.css";

export function Chats() {
  const { t } = useT();
  const topics = t("chats.topics", { returnObjects: true });
  return (
    <section className={cx(styles, "section chats wallpaper")} aria-labelledby="chats-title">
      <div className={cx(styles, "wrap chats-grid")}>
        <div className={styles["chats-text"]}>
          <h2 id="chats-title">{t("chats.title")}</h2>
          <p>{t("chats.body")}</p>
          <p>{t("chats.body2")}</p>
        </div>
        <div>
          <You>{t("chats.ask")}</You>
          <ul className={styles.topics} aria-label={t("chats.listLabel")}>
            {topics.map(({ icon, name, note }) => (
              <li key={name}>
                <span className={styles.em} aria-hidden="true">
                  {icon}
                </span>
                <b>{name}</b>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
