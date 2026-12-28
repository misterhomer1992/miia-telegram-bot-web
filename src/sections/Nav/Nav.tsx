import { Link } from "react-router";
import { Button } from "~/components/Button/Button";
import { LangSwitcher } from "~/components/LangSwitcher/LangSwitcher";
import { ThemeToggle } from "~/components/ThemeToggle/ThemeToggle";
import { useTelegramUrl } from "~/hooks/useTelegramUrl";
import { localizedPath } from "~/i18n/route";
import { useRouteLocale } from "~/i18n/useRouteLocale";
import { useT } from "~/i18n/useT";
import { event } from "~/lib/analytics";
import { cx } from "~/lib/cx";
import styles from "./Nav.module.css";

const ANCHORS = ["what", "start", "prices", "questions"] as const;

export function Nav() {
  const { t } = useT();
  const botUrl = useTelegramUrl();
  const home = localizedPath("/", useRouteLocale());
  return (
    <>
      <a className="skip" href="#content">
        {t("nav.skip")}
      </a>
      <header className={styles.nav}>
        <nav className={cx(styles, "wrap nav-in")} aria-label={t("nav.label")}>
          <Link className="mark" to={home} aria-label={t("nav.home")}>
            <svg viewBox="0 0 300 114" aria-hidden="true">
              <use href="#miia-mark" />
            </svg>
          </Link>
          <div className={styles["nav-links"]}>
            {ANCHORS.map((anchor) => (
              <a key={anchor} href={`${home}#${anchor}`}>
                {t(`nav.links.${anchor}`)}
              </a>
            ))}
          </div>
          <div className={styles["nav-right"]}>
            <ThemeToggle />
            <LangSwitcher />
            <Button
              variant="small"
              href={botUrl}
              external
              onClick={() => event("open_telegram", { surface: "nav" })}
            >
              <span className={styles["cta-long"]}>{t("nav.cta")}</span>
              <span className={styles["cta-short"]}>{t("nav.ctaShort")}</span>
            </Button>
          </div>
        </nav>
      </header>
    </>
  );
}
