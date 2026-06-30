import React from "react";
import { clsx } from "clsx";

export interface PillProps {
  children: React.ReactNode;
  onClose?: () => void;
  draggable?: boolean;
  deleted?: boolean;
  className?: string;
}

export function Pill({ children, onClose, draggable = false, deleted = false, className }: PillProps) {
  return (
    <span
      draggable={draggable}
      className={clsx(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.8125rem] font-medium leading-5 transition-colors",
        deleted
          ? "border-[#e7ebee] bg-[#e7ebee] text-[#414d63] line-through"
          : "border-[#cfd9e0] bg-white text-[#111b2b] hover:border-[#aec1cc] hover:bg-[#f7f9fa]",
        draggable && "cursor-grab active:cursor-grabbing",
        className,
      )}
    >
      {children}
      {onClose && (
        <button
          type="button"
          aria-label="Remove"
          onClick={onClose}
          className="ml-0.5 rounded-full p-0.5 transition-colors hover:bg-[#e7ebee] focus-visible:outline-none focus-visible:shadow-[0px_0px_0px_3px_#98cbff]"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path
              d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </span>
  );
}
