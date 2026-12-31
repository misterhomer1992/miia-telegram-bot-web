import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { setupI18n } from "~/i18n/config";
import { Room } from "./Room";

setupI18n("en");

describe("Room", () => {
  it("opens on the podcast", () => {
    render(<Room />);
    expect(screen.getByRole("radio", { name: "the podcast?" })).toBeChecked();
  });

  it("checks the radio of the chosen question", async () => {
    render(<Room />);
    await userEvent.click(screen.getByText("the chart?"));
    expect(screen.getByRole("radio", { name: "the chart?" })).toBeChecked();
  });

  it("describes every radio by its own answer", () => {
    render(<Room />);
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(9);
    for (const radio of radios) {
      expect(radio).toHaveAttribute(
        "aria-describedby",
        `answer-${(radio as HTMLInputElement).value}`,
      );
      expect(document.getElementById(`answer-${(radio as HTMLInputElement).value}`)).not.toBeNull();
    }
  });
});
