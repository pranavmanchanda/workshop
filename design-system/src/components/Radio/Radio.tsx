import React, { useId } from "react";
import { clsx } from "clsx";

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  helpText?: string;
}

export function Radio({
  label,
  helpText,
  disabled,
  id: idProp,
  className,
  ...props
}: RadioProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;

  return (
    <div className={clsx("flex items-start gap-2", className)}>
      <input
        id={id}
        type="radio"
        disabled={disabled}
        aria-describedby={helpText ? `${id}-help` : undefined}
        className={clsx(
          "mt-0.5 h-4 w-4 shrink-0 cursor-pointer appearance-none rounded-full border border-[#cfd9e0] bg-white transition-shadow",
          "checked:border-[#036fe3] checked:bg-white",
          "checked:shadow-[inset_0_0_0_3px_#036fe3]",
          "hover:border-[#aec1cc]",
          "focus-visible:shadow-[0px_0px_0px_3px_#98cbff] focus-visible:outline-none",
          disabled && "cursor-not-allowed opacity-50",
        )}
        {...props}
      />
      {(label || helpText) && (
        <div className="flex flex-col">
          {label && (
            <label htmlFor={id} className={clsx("text-[0.875rem] leading-5 text-[#111b2b]", disabled && "opacity-50")}>
              {label}
            </label>
          )}
          {helpText && (
            <p id={`${id}-help`} className="text-[0.8125rem] text-[#5a657c]">
              {helpText}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
