import type { ReactNode, MouseEvent } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "small";
  href?: string;
  external?: boolean;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  className?: string;
  "aria-label"?: string;
};

export function Button({
  children,
  variant = "primary",
  href,
  external,
  onClick,
  className,
  ...rest
}: ButtonProps) {
  const cls = ["btn", variant === "small" && "btn-small", className].filter(Boolean).join(" ");
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
