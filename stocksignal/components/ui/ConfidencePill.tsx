import { cn, CONFIDENCE_LABEL } from "@/lib/utils";
import type { Confidence } from "@/lib/types";

interface ConfidencePillProps {
  confidence: Confidence;
  className?: string;
}

export function ConfidencePill({ confidence, className }: ConfidencePillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium",
        confidence === "high" && "bg-[var(--surface-2)] text-[var(--text-muted)]",
        confidence === "medium" && "bg-[var(--bg-warning)] text-[var(--text-warning)]",
        confidence === "low" && "bg-[var(--bg-danger)] text-[var(--text-danger)]",
        className,
      )}
    >
      {CONFIDENCE_LABEL[confidence]}
    </span>
  );
}
