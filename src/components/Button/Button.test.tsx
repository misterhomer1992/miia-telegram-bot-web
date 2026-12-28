import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("renders an <a> when href is provided", () => {
    render(<Button href="/foo">Go</Button>);
    expect(screen.getByRole("link", { name: "Go" })).toHaveAttribute("href", "/foo");
  });

  it("renders a <button> when no href is provided", () => {
    render(<Button>Click</Button>);
    expect(screen.getByRole("button", { name: "Click" })).toBeInTheDocument();
  });

  it("calls onClick handler", async () => {
    const fn = vi.fn();
    render(<Button onClick={fn}>Click</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledOnce();
  });

  it("is primary by default and small on request", () => {
    render(
      <>
        <Button>Big</Button>
        <Button variant="small">Small</Button>
      </>,
    );
    expect(screen.getByRole("button", { name: "Big" })).toHaveClass("btn");
    expect(screen.getByRole("button", { name: "Big" })).not.toHaveClass("btn-small");
    expect(screen.getByRole("button", { name: "Small" })).toHaveClass("btn", "btn-small");
  });

  it("opens external links in a new tab securely", () => {
    render(
      <Button href="https://example.com" external>
        Open
      </Button>,
    );
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
