import { You } from "~/components/You";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import styles from "./Extras.module.css";

// The right answer's place among extras.quiz.options.
const RIGHT = 1;

export function Extras() {
  const { t } = useT();
  const options = t("extras.quiz.options", { returnObjects: true });
  return (
    <section className={cx(styles, "section extras")} aria-labelledby="extras-title">
      <div className="wrap">
        <h2 id="extras-title">{t("extras.title")}</h2>
        <div className={styles["extras-grid"]}>
          <article className={styles.extra}>
            <div className={styles.demo}>
              <You>{t("extras.podcast.ask")}</You>
              <div className={cx(styles, "reply track")}>
                <span className={styles.play} aria-hidden="true">
                  <svg width="24" height="26" viewBox="0 0 24 26" fill="#fff">
                    <path d="M4 2.6a2 2 0 0 1 3-1.7l15 10.4a2 2 0 0 1 0 3.4L7 25.1a2 2 0 0 1-3-1.7Z" />
                  </svg>
                </span>
                <p>
                  <b>{t("extras.podcast.track")}</b>
                  <span>{t("extras.podcast.length")}</span>
                </p>
              </div>
              <You className={styles.second}>{t("extras.podcast.change")}</You>
              <p className={styles.after}>{t("extras.podcast.changeNote")}</p>
            </div>
            <h3>{t("extras.podcast.title")}</h3>
            <p>{t("extras.podcast.body")}</p>
            <p className="cost">{t("extras.podcast.cost")}</p>
          </article>
          <article className={styles.extra}>
            <div className={styles.demo}>
              <You>{t("extras.quiz.ask")}</You>
              <div className={styles.reply}>
                <b>{t("extras.quiz.question")}</b>
                <ul className={styles.options}>
                  {options.map((option, i) => (
                    <li key={option} className={i === RIGHT ? styles.right : undefined}>
                      {option}
                      {i === RIGHT && <span>✓</span>}
                    </li>
                  ))}
                </ul>
                <p className={styles.why}>
                  <span aria-hidden="true">💡</span> {t("extras.quiz.why")}
                </p>
              </div>
            </div>
            <h3>{t("extras.quiz.title")}</h3>
            <p>{t("extras.quiz.body")}</p>
            <p className="cost">{t("extras.quiz.cost")}</p>
          </article>
          <article className={styles.extra}>
            <div className={styles.demo}>
              <You>{t("extras.reminder.ask")}</You>
              <p className={styles.reply}>
                <b>
                  <span aria-hidden="true">⏰</span> {t("extras.reminder.reply")}
                </b>
                {t("extras.reminder.text")}
              </p>
              <You className={styles.second}>{t("extras.reminder.repeat")}</You>
              <p className={styles.after}>{t("extras.reminder.repeatNote")}</p>
            </div>
            <h3>{t("extras.reminder.title")}</h3>
            <p>{t("extras.reminder.body")}</p>
            <p className="cost">{t("extras.reminder.cost")}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
