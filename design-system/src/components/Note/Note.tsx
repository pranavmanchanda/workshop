import React from "react";
import { clsx } from "clsx";

export type NoteVariant = "neutral" | "primary" | "positive" | "warning" | "negative" | "highlight";

export interface NoteProps {
  variant?: NoteVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<NoteVariant, { container: string; icon: string }> = {
  neutral: {
    container: "border-[#cfd9e0] bg-[#f7f9fa] text-[#414d63]",
    icon: "text-[#5a657c]",
  },
  primary: {
    container: "border-[#ceecff] bg-[#e8f5ff] text-[#0041ab]",
    icon: "text-[#036fe3]",
  },
  positive: {
    container: "border-[#cdf3c6] bg-[#eaf9e8] text-[#00550c]",
    icon: "text-[#008539]",
  },
  warning: {
    container: "border-[#fde5c0] bg-[#fff2e4] text-[#b78300]",
    icon: "text-[#b78300]",
  },
  negative: {
    container: "border-[#ffe0e0] bg-[#fff2f2] text-[#bd002a]",
    icon: "text-[#bd002a]",
  },
  highlight: {
    container: "border-[#ede3ff] bg-[#f7f2ff] text-[#5127b5]",
    icon: "text-[#6c3ecf]",
  },
};

export function Note({ variant = "neutral", title, children, className }: NoteProps) {
  const styles = variantStyles[variant];
  return (
    <div
      role="note"
      className={clsx(
        "rounded-[0.375rem] border p-4 text-[0.875rem] leading-5",
        styles.container,
        className,
      )}
    >
      {title && <p className="mb-1 font-semibold">{title}</p>}
      <div>{children}</div>
    </div>
  );
}
