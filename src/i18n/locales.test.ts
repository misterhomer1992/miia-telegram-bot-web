import { describe, expect, it } from "vitest";
import en from "./locales/en.json";
import pl from "./locales/pl.json";
import uk from "./locales/uk.json";

function keys(value: unknown, path = ""): string[] {
  if (typeof value !== "object" || value === null) return [path];
  return Object.entries(value).flatMap(([key, child]) => keys(child, `${path}.${key}`));
}

describe("locale files", () => {
  it.each([
    ["uk", uk],
    ["pl", pl],
  ])("%s has the same keys as en", (_, locale) => {
    expect(keys(locale).sort()).toEqual(keys(en).sort());
  });
});
