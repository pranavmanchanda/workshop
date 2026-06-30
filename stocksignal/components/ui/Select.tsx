import { cn } from "@/lib/utils";
import React, { useId } from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
  error?: string;
}

export function Select({ label, options, placeholder, error, id: idProp, className, ...props }: SelectProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  return (
    <div className="flex flex-col gap-1">
      {label && <label htmlFor={id} className="text-sm font-medium text-[var(--text-primary)]">{label}</label>}
      <div className="relative">
        <select
          id={id}
          className={cn(
            "h-9 w-full appearance-none rounded-[var(--radius)] border bg-[var(--surface-0)] px-3 pr-8 text-sm text-[var(--text-primary)] outline-none transition-shadow",
            error
              ? "border-[var(--border-danger)] focus:shadow-[var(--ring-danger)]"
              : "border-[var(--border)] hover:border-[var(--border-strong)] focus:shadow-[var(--ring)]",
            className,
          )}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 5.5L7 9.5L11 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </span>
      </div>
      {error && <p role="alert" className="text-xs text-[var(--text-danger)]">{error}</p>}
    </div>
  );
}
