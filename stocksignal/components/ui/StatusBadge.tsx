import { cn, STATUS_LABEL, STATUS_ROLE } from "@/lib/utils";
import type { ForecastStatus } from "@/lib/types";

interface StatusBadgeProps {
  status: ForecastStatus;
  className?: string;
}

const roleStyles: Record<string, string> = {
  success: "bg-[var(--bg-success)] text-[var(--text-success)] border-[var(--border-success)]",
  neutral: "bg-[var(--bg-neutral)] text-[var(--text-neutral)] border-[var(--border-neutral)]",
  warning: "bg-[var(--bg-warning)] text-[var(--text-warning)] border-[var(--border-warning)]",
  danger:  "bg-[var(--bg-danger)]  text-[var(--text-danger)]  border-[var(--border-danger)]",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const role = STATUS_ROLE[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium",
        roleStyles[role ?? "neutral"],
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "healthy" && "bg-[var(--text-success)]",
          status === "watch" && "bg-[var(--text-neutral)]",
          status === "at_risk" && "bg-[var(--text-warning)]",
          (status === "critical" || status === "out") && "bg-[var(--text-danger)]",
        )}
      />
      {STATUS_LABEL[status]}
    </span>
  );
}
