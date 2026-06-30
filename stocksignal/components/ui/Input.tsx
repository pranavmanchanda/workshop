import { cn } from "@/lib/utils";
import React, { useId } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helpText?: string;
  error?: string;
}

export function Input({ label, helpText, error, id: idProp, className, ...props }: InputProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  return (
    <div className="flex flex-col gap-1">
      {label && <label htmlFor={id} className="text-sm font-medium text-[var(--text-primary)]">{label}</label>}
      <input
        id={id}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-err` : helpText ? `${id}-help` : undefined}
        className={cn(
          "h-9 w-full rounded-[var(--radius)] border bg-[var(--surface-0)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-shadow",
          error
            ? "border-[var(--border-danger)] focus:shadow-[var(--ring-danger)]"
            : "border-[var(--border)] hover:border-[var(--border-strong)] focus:shadow-[var(--ring)]",
          "disabled:bg-[var(--surface-1)] disabled:cursor-not-allowed disabled:text-[var(--text-muted)]",
          className,
        )}
        {...props}
      />
      {error && <p id={`${id}-err`} role="alert" className="text-xs text-[var(--text-danger)]">{error}</p>}
      {!error && helpText && <p id={`${id}-help`} className="text-xs text-[var(--text-muted)]">{helpText}</p>}
    </div>
  );
}
