import { useCallback, useEffect, useRef } from "react";
import scene from "~/art/scene.svg?raw";
import { Button } from "~/components/Button/Button";
import { useTelegramUrl } from "~/hooks/useTelegramUrl";
import { useT } from "~/i18n/useT";
import { event } from "~/lib/analytics";
import { cx } from "~/lib/cx";
import styles from "./Room.module.css";

// The clickable area over each object, in percent of the picture: left, top, width, height.
const SPOTS = [
  { id: "podcast", box: [66.5, 36.7, 10.13, 20.64] },
  { id: "collar", box: [45.12, 56.19, 11.88, 27.52] },
  { id: "picture", box: [85.75, 18.58, 12.5, 18.35] },
  { id: "clip", box: [67.5, 63.3, 13.75, 18.35] },
  { id: "song", box: [31.56, 59.86, 10.62, 22.94] },
  { id: "sticker", box: [88.75, 67.55, 6.88, 14.91] },
  { id: "chart", box: [89, 48.85, 5.62, 13.76] },
  { id: "voice", box: [23.56, 66.4, 6.88, 17.2] },
  { id: "book", box: [6.5, 76.38, 10, 6.88] },
] as const;

export function Room() {
  const { t } = useT();
  const botUrl = useTelegramUrl();
  const sceneRef = useRef<HTMLDivElement>(null);
  const askRef = useRef<HTMLDivElement>(null);

  // On small screens the picture is wider than the screen: slide it to what was asked for.
  const slide = useCallback((smooth: boolean) => {
    const box = sceneRef.current;
    const checked = askRef.current?.querySelector<HTMLInputElement>("input:checked");
    if (!box || !checked || box.scrollWidth <= box.clientWidth) return;
    const spot = box.querySelector<HTMLElement>(`label[for="${checked.id}"]`);
    if (!spot) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({
      left: spot.offsetLeft + spot.offsetWidth / 2 - box.clientWidth / 2,
      behavior: smooth && !still ? "smooth" : "auto",
    });
  }, []);

  useEffect(() => slide(false), [slide]);

  return (
    <section className={cx(styles, "room wallpaper find")} aria-labelledby="hero-title">
      <div className={styles["room-grid"]}>
        <div className={cx(styles, "wrap room-text")}>
          <div className={styles.in}>
            <h1 id="hero-title">{t("hero.title")}</h1>
            <p className="lede">{t("hero.lede")}</p>
            <div className={styles.go}>
              <Button
                href={botUrl}
                external
                onClick={() => event("open_telegram", { surface: "room" })}
              >
                {t("hero.cta")}
              </Button>
              <p className={styles.note}>{t("hero.note")}</p>
            </div>
          </div>
        </div>
        <div className={styles.scene} ref={sceneRef}>
          <div className={styles["scene-in"]}>
            <div
              className="scene-art"
              role="img"
              aria-label={t("hero.picture")}
              dangerouslySetInnerHTML={{ __html: scene }}
            />
            {SPOTS.map(({ id, box: [left, top, width, height] }) => (
              <label
                key={id}
                className={styles.spot}
                htmlFor={`find-${id}`}
                aria-hidden="true"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${width}%`,
                  height: `${height}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <div
        className={styles.ask}
        ref={askRef}
        role="radiogroup"
        aria-labelledby="ask-legend"
        aria-describedby="ask-intro"
        onChange={() => slide(true)}
      >
        <div className={cx(styles, "wrap ask-in")}>
          <p className={styles["ask-intro"]} id="ask-intro">
            {t("hero.find.intro")}
          </p>
          <div className={styles["ask-row"]}>
            <p className={styles["ask-legend"]} id="ask-legend">
              {t("hero.find.legend")}
            </p>
            {SPOTS.map(({ id }) => [
              <input
                key={`input-${id}`}
                type="radio"
                name="find"
                id={`find-${id}`}
                value={id}
                aria-labelledby={`ask-${id}`}
                aria-describedby={`answer-${id}`}
                defaultChecked={id === "podcast"}
              />,
              <label
                key={`label-${id}`}
                className={styles.chip}
                htmlFor={`find-${id}`}
                id={`ask-${id}`}
              >
                {t(`hero.find.items.${id}.ask`)}
              </label>,
            ])}
          </div>
          <div className={styles.answers}>
            {SPOTS.map(({ id }) => (
              <p key={id} className={`${styles.answer} answer-${id}`} id={`answer-${id}`}>
                {t(`hero.find.items.${id}.answer`)}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
