// Only the three policy routes import this, so the start page does not carry the legal text.
import type { MetaFunction } from "react-router";
import type { Locale } from "../config";
import { indexableTags } from "../pageMeta";
import { localeFromRouteId } from "../route";
import en from "./en.json";
import pl from "./pl.json";
import uk from "./uk.json";

export type PolicyKey = "privacy" | "terms" | "refund";

export type Policy = {
  title: string;
  metaDescription: string;
  lede: string;
  updated: string;
  sections: { id: string; heading: string; body: string[]; list?: string[] }[];
};

export const policies: Record<Locale, Record<PolicyKey, Policy>> = { en, uk, pl };

export function policyMeta(key: PolicyKey): MetaFunction {
  return ({ matches }) => {
    const locale = localeFromRouteId(matches[matches.length - 1]?.id ?? "");
    const { title, metaDescription } = policies[locale][key];
    return indexableTags(key, locale, `${title} | Miia`, metaDescription);
  };
}
