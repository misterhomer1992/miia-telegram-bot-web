import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { setupI18n } from "~/i18n/config";
import { LangSwitcher } from "./LangSwitcher";

setupI18n("en");

function renderAt(path: string) {
  const router = createMemoryRouter([{ path: "*", element: <LangSwitcher /> }], {
    initialEntries: [path],
  });
  render(<RouterProvider router={router} />);
}

describe("LangSwitcher", () => {
  it.each([
    ["/uk/terms", "Polski", "/pl/terms"],
    ["/", "Українська", "/uk"],
    ["/pl", "English", "/"],
  ])("on %s the link to %s keeps the page", (path, name, href) => {
    renderAt(path);
    expect(screen.getByRole("link", { name, hidden: true })).toHaveAttribute("href", href);
  });
});
