import { describe, expect, it } from "vitest";
import en from "./en.json";
import pl from "./pl.json";
import uk from "./uk.json";

/** Key paths; a section is named by its id, so ids and their order must match too. */
function keys(value: unknown, path = ""): string[] {
  if (typeof value !== "object" || value === null) return [path];
  return Object.entries(value).flatMap(([key, child]) => {
    const id = (child as { id?: string } | null)?.id;
    return keys(child, `${path}.${id ? `${key}:${id}` : key}`);
  });
}

describe("policy files", () => {
  it.each([
    ["uk", uk],
    ["pl", pl],
  ])("%s has the same keys and section ids as en", (_, policy) => {
    expect(keys(policy).sort()).toEqual(keys(en).sort());
  });
});
