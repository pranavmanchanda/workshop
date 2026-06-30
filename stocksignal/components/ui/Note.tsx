import { cn } from "@/lib/utils";

type NoteVariant = "info" | "success" | "warning" | "danger" | "neutral";

interface NoteProps {
  variant?: NoteVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<NoteVariant, string> = {
  info:    "border-l-[var(--text-accent)]   bg-[var(--bg-accent)]   text-[var(--text-accent)]",
  success: "border-l-[var(--text-success)]  bg-[var(--bg-success)]  text-[var(--text-success)]",
  warning: "border-l-[var(--text-warning)]  bg-[var(--bg-warning)]  text-[var(--text-warning)]",
  danger:  "border-l-[var(--text-danger)]   bg-[var(--bg-danger)]   text-[var(--text-danger)]",
  neutral: "border-l-[var(--border-strong)] bg-[var(--surface-1)]   text-[var(--text-secondary)]",
};

export function Note({ variant = "info", title, children, className }: NoteProps) {
  return (
    <div className={cn("rounded-r-[var(--radius)] border-l-2 p-3 text-sm", variantStyles[variant], className)}>
      {title && <p className="mb-1 font-medium">{title}</p>}
      <div className="text-[var(--text-primary)]">{children}</div>
    </div>
  );
}
