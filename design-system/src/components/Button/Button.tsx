import React from "react";
import { clsx } from "clsx";

export type ButtonVariant = "primary" | "secondary" | "positive" | "negative" | "transparent";
export type ButtonSize = "small" | "medium";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#036fe3] text-white border border-[#036fe3] hover:bg-[#0059c8] hover:border-[#0059c8] active:bg-[#0041ab] active:border-[#0041ab] disabled:bg-[#cfd9e0] disabled:border-[#cfd9e0] disabled:text-[#67728a]",
  secondary:
    "bg-white text-[#111b2b] border border-[#cfd9e0] hover:bg-[#f7f9fa] hover:border-[#aec1cc] active:bg-[#e7ebee] active:border-[#aec1cc] disabled:bg-white disabled:text-[#67728a] disabled:border-[#e7ebee]",
  positive:
    "bg-[#008539] text-white border border-[#008539] hover:bg-[#006d23] hover:border-[#006d23] active:bg-[#00550c] active:border-[#00550c] disabled:bg-[#cfd9e0] disabled:border-[#cfd9e0] disabled:text-[#67728a]",
  negative:
    "bg-[#bd002a] text-white border border-[#bd002a] hover:bg-[#990017] hover:border-[#990017] active:bg-[#990017] active:border-[#990017] disabled:bg-[#cfd9e0] disabled:border-[#cfd9e0] disabled:text-[#67728a]",
  transparent:
    "bg-transparent text-[#111b2b] border border-transparent hover:bg-[#f7f9fa] active:bg-[#e7ebee] disabled:text-[#67728a]",
};

const sizeStyles: Record<ButtonSize, string> = {
  small: "h-8 px-3 py-1.5 text-[0.875rem] leading-5",
  medium: "h-10 px-4 py-2.5 text-[0.875rem] leading-5",
};

export function Button({
  variant = "primary",
  size = "medium",
  loading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-[0.375rem] font-medium transition-colors duration-150",
        "focus-visible:outline-none focus-visible:shadow-[0px_0px_0px_3px_#98cbff]",
        "disabled:cursor-not-allowed",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}
