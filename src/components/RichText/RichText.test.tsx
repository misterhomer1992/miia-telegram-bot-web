import { render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { RichText } from "./RichText";

function html(text: string) {
  const router = createMemoryRouter([{ id: "terms-uk", path: "/", element: <RichText text={text} /> }]);
  return render(<RouterProvider router={router} />).container.innerHTML;
}

describe("RichText", () => {
  it("leaves plain text alone, markup included", () => {
    expect(html("a <b> (c) [d]")).toBe("a &lt;b&gt; (c) [d]");
  });

  it("opens an http link in a new tab", () => {
    expect(html("see [Polar](https://polar.sh).")).toBe(
      'see <a href="https://polar.sh" target="_blank" rel="noopener noreferrer">Polar</a>.',
    );
  });

  it("gives a site path the locale prefix", () => {
    expect(html("[Terms](/terms)")).toBe('<a href="/uk/terms" data-discover="true">Terms</a>');
  });

  it("renders two links, mailto among them, in one string", () => {
    expect(html("[a](mailto:x@y.z) or [b](/privacy)")).toBe(
      '<a href="mailto:x@y.z">a</a> or <a href="/uk/privacy" data-discover="true">b</a>',
    );
  });
});
