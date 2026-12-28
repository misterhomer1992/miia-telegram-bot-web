import { useMatches } from "react-router";
import { localeFromRouteId } from "./route";

export function useRouteLocale() {
  const matches = useMatches();
  return localeFromRouteId(matches[matches.length - 1]?.id ?? "");
}
