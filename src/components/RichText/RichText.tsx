import { Link } from "react-router";
import { localizedPath } from "~/i18n/route";
import { useRouteLocale } from "~/i18n/useRouteLocale";

// Two capture groups: `split` yields [text, label, target, text, label, target, ..., text].
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Plain text with `[label](target)` links, as elements and never as an HTML string. */
export function RichText({ text }: { text: string }) {
  const locale = useRouteLocale();
  const parts = text.split(LINK);
  return parts.map((part, i) => {
    if (i % 3 === 0) return part;
    if (i % 3 === 2) return null;
    const target = parts[i + 1] as string;
    if (target.startsWith("/")) {
      return (
        <Link key={i} to={localizedPath(target, locale)}>
          {part}
        </Link>
      );
    }
    const external = target.startsWith("http");
    return (
      <a
        key={i}
        href={target}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {part}
      </a>
    );
  });
}
