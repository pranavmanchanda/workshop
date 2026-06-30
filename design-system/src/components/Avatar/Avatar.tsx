import React from "react";
import { clsx } from "clsx";

export type AvatarSize = "tiny" | "small" | "medium" | "large";
export type AvatarColor =
  | "default"
  | "blue"
  | "orchid"
  | "orange"
  | "olive"
  | "purple"
  | "ocean"
  | "strawberry"
  | "gold"
  | "green";

export interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: AvatarSize;
  color?: AvatarColor;
  muted?: boolean;
  className?: string;
}

const sizeStyles: Record<AvatarSize, { container: string; text: string }> = {
  tiny: { container: "h-5 w-5", text: "text-[0.625rem]" },
  small: { container: "h-8 w-8", text: "text-[0.75rem]" },
  medium: { container: "h-10 w-10", text: "text-[0.875rem]" },
  large: { container: "h-16 w-16", text: "text-[1.25rem]" },
};

const colorStyles: Record<AvatarColor, string> = {
  default: "bg-[#e7ebee] text-[#414d63]",
  blue: "bg-[#ceecff] text-[#0041ab]",
  orchid: "bg-[#ede3ff] text-[#5127b5]",
  orange: "bg-[#fde5c0] text-[#cc4500]",
  olive: "bg-[#eaf9e8] text-[#747826]",
  purple: "bg-[#ede3ff] text-[#6c3ecf]",
  ocean: "bg-[#ceecff] text-[#007f9b]",
  strawberry: "bg-[#ffe0e0] text-[#ff4c95]",
  gold: "bg-[#fde5c0] text-[#b78300]",
  green: "bg-[#cdf3c6] text-[#008539]",
};

export function Avatar({
  src,
  alt = "",
  initials,
  size = "medium",
  color = "default",
  muted = false,
  className,
}: AvatarProps) {
  const sizes = sizeStyles[size];
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-medium",
        sizes.container,
        sizes.text,
        !src && colorStyles[color],
        muted && "opacity-50",
        className,
      )}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <span aria-hidden="true">{initials ?? alt.slice(0, 2).toUpperCase()}</span>
      )}
    </span>
  );
}
