import ring from "~/art/button-ring.svg?raw";
import { Button } from "~/components/Button/Button";
import { useTelegramUrl } from "~/hooks/useTelegramUrl";
import { useT } from "~/i18n/useT";
import { event } from "~/lib/analytics";
import { cx } from "~/lib/cx";
import styles from "./Closing.module.css";

export function Closing() {
  const { t } = useT();
  const botUrl = useTelegramUrl();
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <div className={cx(styles, "wrap closing-in")}>
        <h2 id="closing-title">{t("closing.question")}</h2>
        <div className="ringed">
          <Button
            href={botUrl}
            external
            onClick={() => event("open_telegram", { surface: "closing" })}
          >
            {t("closing.cta")}
          </Button>
          {/* `contents`: the ring is positioned against `.ringed`, not this wrapper. */}
          <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: ring }} />
        </div>
        <p>{t("closing.note")}</p>
        <svg className={styles.dog} viewBox="727 506 186 223" aria-hidden="true">
          <use href="#art-dog" x="727" y="506" width="186" height="230" />
        </svg>
      </div>
    </section>
  );
}
