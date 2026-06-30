import React from "react";
import { clsx } from "clsx";

export type TextLinkVariant =
  | "primary"
  | "secondary"
  | "positive"
  | "negative"
  | "white"
  | "muted"
  | "highlight";

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: TextLinkVariant;
  children: React.ReactNode;
}

const variantStyles: Record<TextLinkVariant, string> = {
  primary:
    "text-[#036fe3] hover:text-[#0059c8] hover:underline disabled:text-[#aec1cc]",
  secondary:
    "text-[#111b2b] hover:text-[#036fe3] hover:underline",
  positive:
    "text-[#008539] hover:text-[#006d23] hover:underline",
  negative:
    "text-[#bd002a] hover:text-[#990017] hover:underline",
  white:
    "text-white hover:text-white hover:underline opacity-90 hover:opacity-100",
  muted:
    "text-[#5a657c] hover:text-[#111b2b] hover:underline",
  highlight:
    "text-[#6c3ecf] hover:text-[#5127b5] hover:underline",
};

export function TextLink({
  variant = "primary",
  className,
  children,
  ...props
}: TextLinkProps) {
  return (
    <a
      className={clsx(
        "inline font-medium transition-colors focus-visible:outline-none focus-visible:shadow-[0px_0px_0px_3px_#98cbff] rounded-sm",
        variantStyles[variant],
        "aria-disabled:opacity-50 aria-disabled:pointer-events-none",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
