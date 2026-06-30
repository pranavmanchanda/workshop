import React, { useState, useRef, useId } from "react";
import { clsx } from "clsx";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  content: React.ReactNode;
  placement?: TooltipPlacement;
  children: React.ReactElement;
  className?: string;
}

const placementStyles: Record<TooltipPlacement, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

export function Tooltip({ content, placement = "top", children, className }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();
  const child = React.Children.only(children);

  return (
    <span className="relative inline-flex">
      {React.cloneElement(child, {
        "aria-describedby": tooltipId,
        onMouseEnter: () => setVisible(true),
        onMouseLeave: () => setVisible(false),
        onFocus: () => setVisible(true),
        onBlur: () => setVisible(false),
      })}
      {visible && (
        <span
          id={tooltipId}
          role="tooltip"
          className={clsx(
            "pointer-events-none absolute z-[100] whitespace-nowrap rounded-[0.375rem] bg-[#111b2b] px-2 py-1 text-[0.75rem] leading-4 text-white shadow-[0px_6px_12px_-2px_rgba(25,37,50,0.10),0px_3px_7px_-3px_rgba(25,37,50,0.10),0px_0px_0px_1px_rgba(25,37,50,0.10)]",
            placementStyles[placement],
            className,
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}
