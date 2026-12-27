import { useEffect, useRef } from "react";
import { You } from "~/components/You";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import styles from "./Makes.module.css";

type BotButton = { icon: string; label: string };

function Keys({ buttons }: { buttons: BotButton[] }) {
  return (
    <p className="keys">
      {buttons.map(({ icon, label }) => (
        <span key={label}>
          <span aria-hidden="true">{icon}</span>
          <span>{label}</span>
        </span>
      ))}
    </p>
  );
}

export function Makes() {
  const { t } = useT();
  const clipRef = useRef<HTMLDivElement>(null);

  // The clip plays once, when it comes into view.
  useEffect(() => {
    const clip = clipRef.current;
    if (!clip || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        clip.classList.add(...cx(styles, "seen").split(" "));
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(clip);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={cx(styles, "section makes")} id="what" aria-labelledby="makes-title">
      <div className="wrap">
        <h2 id="makes-title">{t("makes.title")}</h2>
        <p className="lede">{t("makes.lede")}</p>
        <div className={styles["makes-grid"]}>
          <article className={cx(styles, "make make-picture")}>
            <You>{t("makes.picture.ask")}</You>
            <div className={styles.shot}>
              <svg viewBox="0 0 320 240" role="img" aria-label={t("makes.picture.alt")}>
                <use href="#art-lighthouse" />
              </svg>
              <Keys buttons={t("makes.picture.buttons", { returnObjects: true })} />
            </div>
            <h3>{t("makes.picture.title")}</h3>
            <p>{t("makes.picture.body")}</p>
            <p className="cost">{t("makes.picture.cost")}</p>
          </article>
          <article className={cx(styles, "make make-clip")}>
            <You>{t("makes.clip.ask")}</You>
            <div
              className={cx(styles, "shot clip-shot")}
              data-time={t("makes.clip.duration")}
              ref={clipRef}
            >
              <svg viewBox="0 0 320 240" role="img" aria-label={t("makes.clip.alt")}>
                <use href="#art-lighthouse" />
              </svg>
            </div>
            <h3>{t("makes.clip.title")}</h3>
            <p>{t("makes.clip.body")}</p>
            <p className="cost">{t("makes.clip.cost")}</p>
          </article>
          <article className={cx(styles, "make sticker-row")}>
            <You>{t("makes.sticker.ask")}</You>
            <div className={styles["sticker-shot"]}>
              <svg viewBox="0 0 200 250" role="img" aria-label={t("makes.sticker.alt")}>
                <use href="#art-lighthouse-sticker" />
              </svg>
              <Keys buttons={[t("makes.sticker.button", { returnObjects: true })]} />
            </div>
            <div className={styles["sticker-words"]}>
              <h3>{t("makes.sticker.title")}</h3>
              <p>{t("makes.sticker.body")}</p>
              <p className="cost">{t("makes.sticker.cost")}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
