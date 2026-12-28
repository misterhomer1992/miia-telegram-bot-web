import { Button } from "~/components/Button/Button";
import { setupI18n } from "~/i18n/config";
import { pageMeta } from "~/i18n/pageMeta";
import { useRouteLocale } from "~/i18n/useRouteLocale";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import { PageLayout } from "~/sections/PageLayout/PageLayout";
import styles from "./contact.module.css";

export const meta = pageMeta("contact");

const CONTACT_EMAIL = "miia.bot@atomicmail.io";

export default function Contact() {
  setupI18n(useRouteLocale());

  const { t } = useT();
  const tips = t("pages.contact.tips", { returnObjects: true }) as string[];
  return (
    <PageLayout title={t("pages.contact.title")} lede={t("pages.contact.lede")} prop="dog">
      <div className={cx(styles, "wrap reach")}>
        <div>
          <dl>
            <dt>{t("pages.contact.emailLabel")}</dt>
            <dd>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </dd>
            <dt>{t("pages.contact.telegramLabel")}</dt>
            <dd>
              <a href="https://t.me/mariuschik" target="_blank" rel="noopener noreferrer">
                @mariuschik
              </a>
            </dd>
          </dl>
          <Button href={`mailto:${CONTACT_EMAIL}`}>{t("pages.contact.cta")}</Button>
        </div>
        <section className={styles.tips} aria-labelledby="tips-title">
          <h2 id="tips-title">{t("pages.contact.tipsTitle")}</h2>
          <ul className="dots">
            {tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      </div>
    </PageLayout>
  );
}
