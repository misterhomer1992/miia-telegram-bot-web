import { Link } from "react-router";
import { Button } from "~/components/Button/Button";
import { Film } from "~/components/Film/Film";
import { Jar } from "~/components/Jar/Jar";
import { useTelegramUrl } from "~/hooks/useTelegramUrl";
import { localizedPath } from "~/i18n/route";
import { useRouteLocale } from "~/i18n/useRouteLocale";
import { useT } from "~/i18n/useT";
import { event } from "~/lib/analytics";
import { cx } from "~/lib/cx";
import styles from "./Prices.module.css";

// What the bot grants; the jars and the film strips are drawn from these.
const PLAN_CREDITS: Record<string, number> = {
  free: 250_000,
  basic: 2_000_000,
  intelligent: 4_000_000,
  pro: 8_400_000,
};
const PACK_CREDITS = 1_500_000;
const VIDEO_PACK_CLIPS = [13, 34, 58];

export function Prices() {
  const { t } = useT();
  const locale = useRouteLocale();
  const botUrl = useTelegramUrl();
  const plans = t("pricing.plans", { returnObjects: true }) as Array<{
    id: string;
    name: string;
    price: string;
    credits: string;
    more?: string;
    buys: string;
  }>;
  const videoPacks = t("pricing.video.packs", { returnObjects: true });
  const columns = t("pricing.costsColumns", { returnObjects: true });
  const costs = t("pricing.costs", { returnObjects: true });

  return (
    <section className={cx(styles, "section prices")} id="prices" aria-labelledby="prices-title">
      <div className="wrap">
        <h2 id="prices-title">{t("pricing.title")}</h2>
        <p className="lede">{t("pricing.lede")}</p>
        <ul className={styles.shelf}>
          {plans.map((plan) => (
            <li key={plan.id} className={styles.plan}>
              <div className={styles.stand}>
                <Jar credits={PLAN_CREDITS[plan.id] ?? 0} />
              </div>
              <div className={styles["plan-text"]}>
                <h3>{plan.name}</h3>
                <p className={styles.tag}>
                  <b>{plan.price}</b>
                  {plan.id !== "free" && <span>{t("pricing.perMonth")}</span>}
                </p>
                <p className={styles.credits}>{plan.credits}</p>
                {plan.more && <p className={styles.more}>{plan.more}</p>}
                <p className={styles.buys}>{plan.buys}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={styles.jarsnote}>{t("pricing.jarsNote")}</p>
        <p className={styles.terms}>{t("pricing.terms")}</p>

        <div className={styles.extras}>
          <div className={styles["extra-cols"]}>
            <h3>{t("pricing.extrasTitle")}</h3>
            <div className={styles.pack}>
              <Jar credits={PACK_CREDITS} />
              <div>
                <h4>{t("pricing.pack.name")}</h4>
                <p className={styles.big}>{t("pricing.pack.price")}</p>
                <p>
                  <b>{t("pricing.pack.amount")}</b>
                </p>
                <p className={styles.muted}>{t("pricing.pack.body")}</p>
              </div>
            </div>
            <div className={styles.videos}>
              <h4>{t("pricing.video.name")}</h4>
              <p className={styles.muted}>{t("pricing.video.body")}</p>
              <ul className={styles["video-list"]}>
                {videoPacks.map(({ price, clips }, i) => (
                  <li key={price}>
                    <span className={styles.big}>{price}</span>
                    <div>
                      <b>{clips}</b>
                      <Film clips={VIDEO_PACK_CLIPS[i] ?? 0} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={styles.costs}>
            <table>
              <caption>{t("pricing.costsTitle")}</caption>
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {costs.map(([what, credits]) => (
                  <tr key={what}>
                    <th scope="row">{what}</th>
                    <td>{credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={styles.pay}>
              <div>
                <p>{t("pricing.payment")}</p>
                <p className={styles["pay-links"]}>
                  <Link className="link" to={localizedPath("/terms", locale)}>
                    {t("pricing.links.terms")}
                  </Link>
                  <Link className="link" to={localizedPath("/refund", locale)}>
                    {t("pricing.links.refunds")}
                  </Link>
                </p>
              </div>
              <Button
                href={botUrl}
                external
                onClick={() => event("open_telegram", { surface: "prices" })}
              >
                {t("hero.cta")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
