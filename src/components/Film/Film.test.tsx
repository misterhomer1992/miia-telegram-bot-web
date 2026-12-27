import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Film } from "./Film";

describe("Film", () => {
  it.each([13, 34, 58])("draws %i frames", (clips) => {
    const { container } = render(<Film clips={clips} />);
    expect(container.querySelectorAll("[data-frame]")).toHaveLength(clips);
  });
});
