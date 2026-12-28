import ring from "~/art/jar-ring.svg?raw";
import { Button } from "~/components/Button/Button";
import { Jar } from "~/components/Jar/Jar";
import { RichText } from "~/components/RichText/RichText";
import { You } from "~/components/You";
import { useTelegramUrl } from "~/hooks/useTelegramUrl";
import { useT } from "~/i18n/useT";
import { event } from "~/lib/analytics";
import { cx } from "~/lib/cx";
import styles from "./PaymentSuccess.module.css";

export function PaymentSuccess() {
  const { t } = useT();
  const botUrl = useTelegramUrl();
  return (
    <section className={cx(styles, "paid wallpaper")} aria-labelledby="paid-title">
      <div className={cx(styles, "wrap paid-in")}>
        <div>
          <h1 id="paid-title">{t("success.title")}</h1>
          <p className="lede">{t("success.body")}</p>
          <Button
            href={botUrl}
            external
            onClick={() => event("open_telegram", { surface: "success" })}
          >
            {t("success.cta")}
          </Button>
          <p className={styles.help}>
            <RichText text={t("success.help")} />
          </p>
          <p>{t("success.close")}</p>
        </div>
        <div className={styles.found}>
          <You>{t("success.question")}</You>
          <div className={styles.stand} role="img" aria-label={t("success.pictureAlt")}>
            <Jar credits={2_000_000} />
            {/* `contents`: the ring is positioned against `.stand`, not this wrapper. */}
            <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: ring }} />
          </div>
          <p className={styles.reply}>{t("success.answer")}</p>
        </div>
      </div>
    </section>
  );
}
