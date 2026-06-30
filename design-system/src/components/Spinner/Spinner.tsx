import React from "react";
import { clsx } from "clsx";

export type SpinnerSize = "small" | "medium" | "large";

export interface SpinnerProps {
  size?: SpinnerSize;
  label?: string;
  className?: string;
}

const sizeStyles: Record<SpinnerSize, string> = {
  small: "h-4 w-4 border-2",
  medium: "h-6 w-6 border-2",
  large: "h-8 w-8 border-[3px]",
};

export function Spinner({ size = "medium", label = "Loading…", className }: SpinnerProps) {
  return (
    <span role="status" aria-label={label} className={clsx("inline-block", className)}>
      <span
        className={clsx(
          "block animate-spin rounded-full border-[#cfd9e0] border-t-[#036fe3]",
          sizeStyles[size],
        )}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
