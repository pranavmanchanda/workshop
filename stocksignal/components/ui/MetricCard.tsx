import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string | number;
  sub?: string;
  role?: "accent" | "success" | "warning" | "danger" | "neutral";
  className?: string;
}

const roleStyles: Record<string, string> = {
  accent:  "border-[var(--border-accent)]  bg-[var(--bg-accent)]",
  success: "border-[var(--border-success)] bg-[var(--bg-success)]",
  warning: "border-[var(--border-warning)] bg-[var(--bg-warning)]",
  danger:  "border-[var(--border-danger)]  bg-[var(--bg-danger)]",
  neutral: "border-[var(--border)] bg-[var(--surface-0)]",
};

const valueRoleStyles: Record<string, string> = {
  accent:  "text-[var(--text-accent)]",
  success: "text-[var(--text-success)]",
  warning: "text-[var(--text-warning)]",
  danger:  "text-[var(--text-danger)]",
  neutral: "text-[var(--text-primary)]",
};

export function MetricCard({ label, value, sub, role = "neutral", className }: MetricCardProps) {
  return (
    <div className={cn("rounded-[var(--radius-lg)] border p-4", roleStyles[role], className)}>
      <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wide">{label}</p>
      <p className={cn("mt-1 text-2xl font-semibold tabular-nums", valueRoleStyles[role])}>{value}</p>
      {sub && <p className="mt-0.5 text-xs text-[var(--text-muted)]">{sub}</p>}
    </div>
  );
}
