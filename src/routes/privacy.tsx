import { setupI18n } from "~/i18n/config";
import { policies, policyMeta } from "~/i18n/policies";
import { useRouteLocale } from "~/i18n/useRouteLocale";
import { PolicyPage } from "~/sections/PolicyPage/PolicyPage";

export const meta = policyMeta("privacy");

export default function Privacy() {
  const locale = useRouteLocale();
  setupI18n(locale);

  return <PolicyPage policy={policies[locale].privacy} prop="keys" />;
}
