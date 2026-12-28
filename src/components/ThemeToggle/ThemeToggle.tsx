import { useTheme } from "~/hooks/useTheme";
import { useT } from "~/i18n/useT";
import { event } from "~/lib/analytics";
import { cx } from "~/lib/cx";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  const { t } = useT();
  const [, toggle] = useTheme();
  return (
    <button
      type="button"
      className={cx(styles, "icon-btn")}
      onClick={() => {
        event("theme_toggle");
        toggle();
      }}
    >
      {/* CSS picks the name: the server cannot know the visitor's theme. */}
      <span className="vh day">{t("nav.toDark")}</span>
      <span className="vh night">{t("nav.toLight")}</span>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9.5 5h9l3.5 10H6ZM14 15v9M9 24.5h10" />
        <path className={styles.rays} d="M3.5 6 5 7M2.5 11.5h2M24.5 6 23 7M25.5 11.5h-2" />
      </svg>
    </button>
  );
}
