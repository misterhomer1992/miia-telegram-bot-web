import { useT } from "~/i18n/useT";

/** What a person writes to Miia. */
export function You({ children, className = "" }: { children: string; className?: string }) {
  const { t } = useT();
  return (
    <p className={`you ${className}`.trim()}>
      <span className="vh">{t("makes.you")}: </span>
      <span>{children}</span>
    </p>
  );
}
