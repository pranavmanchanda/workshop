interface SparklineProps {
  data: number[];
  className?: string;
}

export function Sparkline({ data, className }: SparklineProps) {
  const max = Math.max(...data, 1);
  return (
    <div
      className={`flex items-end gap-[2px] h-8 ${className ?? ""}`}
      aria-hidden="true"
    >
      {data.map((v, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm bg-[var(--text-accent)] opacity-70"
          style={{ height: `${Math.max(Math.round((v / max) * 100), 8)}%` }}
        />
      ))}
    </div>
  );
}
