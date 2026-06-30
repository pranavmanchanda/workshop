import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  role?: "accent" | "success" | "warning" | "danger" | "neutral";
  className?: string;
}

const roleStyles: Record<string, string> = {
  accent:  "bg-[var(--bg-accent)]   text-[var(--text-accent)]   border-[var(--border-accent)]",
  success: "bg-[var(--bg-success)]  text-[var(--text-success)]  border-[var(--border-success)]",
  warning: "bg-[var(--bg-warning)]  text-[var(--text-warning)]  border-[var(--border-warning)]",
  danger:  "bg-[var(--bg-danger)]   text-[var(--text-danger)]   border-[var(--border-danger)]",
  neutral: "bg-[var(--bg-neutral)]  text-[var(--text-neutral)]  border-[var(--border-neutral)]",
};

export function Badge({ children, role = "neutral", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center rounded px-1.5 py-0.5 text-xs font-medium border", roleStyles[role], className)}>
      {children}
    </span>
  );
}
