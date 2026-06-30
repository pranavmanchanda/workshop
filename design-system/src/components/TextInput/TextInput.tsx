import React, { useId } from "react";
import { clsx } from "clsx";

export type TextInputSize = "small" | "medium";

export interface TextInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helpText?: string;
  errorText?: string;
  size?: TextInputSize;
  invalid?: boolean;
}

const sizeStyles: Record<TextInputSize, { input: string; label: string }> = {
  small: { input: "h-8 px-3 text-[0.8125rem]", label: "text-[0.8125rem]" },
  medium: { input: "h-10 px-3 text-[0.875rem]", label: "text-[0.875rem]" },
};

export function TextInput({
  label,
  helpText,
  errorText,
  size = "medium",
  invalid,
  disabled,
  id: idProp,
  className,
  ...props
}: TextInputProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const isInvalid = invalid || Boolean(errorText);
  const sizes = sizeStyles[size];

  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      {label && (
        <label htmlFor={id} className={clsx("font-medium text-[#111b2b]", sizes.label)}>
          {label}
        </label>
      )}
      <input
        id={id}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        aria-describedby={errorText ? `${id}-error` : helpText ? `${id}-help` : undefined}
        className={clsx(
          "w-full rounded-[0.375rem] border bg-white leading-5 text-[#111b2b] outline-none transition-shadow placeholder:text-[#67728a]",
          sizes.input,
          isInvalid
            ? "border-[#bd002a] focus:shadow-[0px_0px_0px_3px_#ffb1b2]"
            : "border-[#cfd9e0] hover:border-[#aec1cc] focus:shadow-[0px_0px_0px_3px_#98cbff]",
          disabled && "cursor-not-allowed bg-[#f7f9fa] text-[#67728a] border-[#e7ebee]",
        )}
        {...props}
      />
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
