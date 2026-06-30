import React from "react";
import { clsx } from "clsx";

export type BadgeVariant =
  | "primary"
  | "primaryFilled"
  | "positive"
  | "negative"
  | "warning"
  | "secondary"
  | "featured";
export type BadgeSize = "small" | "medium";

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: "bg-[#ceecff] text-[#0041ab]",
  primaryFilled: "bg-[#036fe3] text-white",
  positive: "bg-[#cdf3c6] text-[#00550c]",
  negative: "bg-[#ffe0e0] text-[#bd002a]",
  warning: "bg-[#fde5c0] text-[#b78300]",
  secondary: "bg-[#e7ebee] text-[#414d63]",
  featured: "bg-[#ede3ff] text-[#5127b5]",
};

const sizeStyles: Record<BadgeSize, string> = {
  small: "text-[0.75rem] px-1.5 py-0.5 rounded",
  medium: "text-[0.8125rem] px-2 py-0.5 rounded",
};

export function Badge({ variant = "secondary", size = "medium", children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center font-medium leading-none",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
