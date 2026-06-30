import React, { useId } from "react";
import { clsx } from "clsx";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  helpText?: string;
  indeterminate?: boolean;
}

export function Checkbox({
  label,
  helpText,
  indeterminate = false,
  disabled,
  id: idProp,
  className,
  ref: _ref,
  ...props
}: CheckboxProps & { ref?: React.Ref<HTMLInputElement> }) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <div className={clsx("flex items-start gap-2", className)}>
      <input
        ref={inputRef}
        id={id}
        type="checkbox"
        disabled={disabled}
        aria-describedby={helpText ? `${id}-help` : undefined}
        className={clsx(
          "mt-0.5 h-4 w-4 shrink-0 cursor-pointer appearance-none rounded border border-[#cfd9e0] bg-white transition-shadow",
          "checked:border-[#036fe3] checked:bg-[#036fe3]",
          "indeterminate:border-[#036fe3] indeterminate:bg-[#036fe3]",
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
