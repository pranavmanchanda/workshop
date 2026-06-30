import React, { useId, useState, useRef, useEffect } from "react";
import { clsx } from "clsx";

export type SelectSize = "small" | "medium";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  helpText?: string;
  errorText?: string;
  size?: SelectSize;
  invalid?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
}

const sizeStyles: Record<SelectSize, string> = {
  small: "h-8 px-3 text-[0.8125rem]",
  medium: "h-10 px-3 text-[0.875rem]",
};

export function Select({
  options,
  value,
  onChange,
  placeholder,
  label,
  helpText,
  errorText,
  size = "medium",
  invalid,
  disabled,
  id: idProp,
  className,
}: SelectProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const isInvalid = invalid || Boolean(errorText);

  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      {label && (
        <label htmlFor={id} className="text-[0.875rem] font-medium text-[#111b2b]">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
          aria-invalid={isInvalid || undefined}
          aria-describedby={errorText ? `${id}-error` : helpText ? `${id}-help` : undefined}
          className={clsx(
            "w-full appearance-none rounded-[0.375rem] border bg-white pr-8 leading-5 text-[#111b2b] outline-none transition-shadow",
            sizeStyles[size],
            isInvalid
              ? "border-[#bd002a] focus:shadow-[0px_0px_0px_3px_#ffb1b2]"
              : "border-[#cfd9e0] hover:border-[#aec1cc] focus:shadow-[0px_0px_0px_3px_#98cbff]",
            disabled && "cursor-not-allowed bg-[#f7f9fa] text-[#67728a] border-[#e7ebee]",
            !value && "text-[#67728a]",
          )}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#5a657c]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      {errorText && (
        <p id={`${id}-error`} role="alert" className="text-[0.8125rem] text-[#bd002a]">
          {errorText}
        </p>
      )}
      {!errorText && helpText && (
        <p id={`${id}-help`} className="text-[0.8125rem] text-[#5a657c]">
          {helpText}
        </p>
      )}
    </div>
  );
}
