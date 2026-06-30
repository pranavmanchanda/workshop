import { cn } from "@/lib/utils";
import React from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--text-accent)] text-white border border-[var(--text-accent)] hover:opacity-90 active:opacity-80 disabled:bg-[var(--surface-3)] disabled:border-[var(--surface-3)] disabled:text-[var(--text-muted)]",
  secondary:
    "bg-[var(--surface-0)] text-[var(--text-primary)] border border-[var(--border)] hover:bg-[var(--surface-1)] active:bg-[var(--surface-2)] disabled:text-[var(--text-muted)]",
  ghost:
    "bg-transparent text-[var(--text-secondary)] border border-transparent hover:bg-[var(--surface-1)] active:bg-[var(--surface-2)] disabled:text-[var(--text-muted)]",
  danger:
    "bg-[var(--bg-danger)] text-[var(--text-danger)] border border-[var(--border-danger)] hover:bg-[var(--text-danger)] hover:text-white disabled:opacity-50",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-9 px-4 text-sm",
  lg: "h-10 px-5 text-sm",
};

export function Button({
  variant = "secondary",
  size = "md",
  loading,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] font-medium transition-colors duration-100 disabled:cursor-not-allowed focus-visible:outline-none",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {loading && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {children}
    </button>
  );
}
