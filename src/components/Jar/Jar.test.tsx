import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Jar } from "./Jar";

const viewBox = (credits: number) =>
  render(<Jar credits={credits} />)
    .container.querySelector("svg")!
    .getAttribute("viewBox");

describe("Jar", () => {
  it("draws the volume to scale", () => {
    expect(viewBox(8_400_000)).toBe("0 0 222.0 300.0");
    expect(viewBox(250_000)).toBe("0 0 68.8 93.0");
  });
});
