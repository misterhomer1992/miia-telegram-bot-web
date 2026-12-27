import avatar from "~/assets/logo-avatar.svg";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import styles from "./Start.module.css";

export function Start() {
  const { t } = useT();
  const steps = t("start.steps", { returnObjects: true });
  return (
    <section className={cx(styles, "section start")} id="start" aria-labelledby="start-title">
      <div className="wrap">
        <h2 id="start-title">{t("start.title")}</h2>
        <ol className={styles.steps}>
          {steps.map(({ title, body }, i) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
              {i === 0 && (
                <div className={styles.botcard}>
                  <img
                    src={avatar}
                    width="80"
                    height="80"
                    loading="lazy"
                    alt={t("start.avatarAlt")}
                  />
                  <p>
                    <b>{t("start.botName")}</b>
                    <span>{t("start.botHandle")}</span>
                  </p>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
