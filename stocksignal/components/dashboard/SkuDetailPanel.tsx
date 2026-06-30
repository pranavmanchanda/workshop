"use client";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ConfidencePill } from "@/components/ui/ConfidencePill";
import { ReorderForm } from "./ReorderForm";
import { VelocityChart } from "@/components/charts/VelocityChart";
import { mockVelocityHistory } from "@/lib/mock-data";
import { formatDate, daysFromNow } from "@/lib/utils";
import { cn } from "@/lib/utils";

function daysColor(d: number) {
  if (d <= 0) return "text-[var(--text-danger)]";
  if (d < 14) return "text-[var(--text-danger)]";
  if (d < 30) return "text-[var(--text-warning)]";
  return "text-[var(--text-success)]";
}

export function SkuDetailPanel() {
  const {
    showDetail, setShowDetail, forecasts, reorders,
    festivalMode, syncFailed,
  } = useStore();

  const forecast = forecasts.find(f => f.id === showDetail);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setShowDetail(null);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setShowDetail]);

  if (!forecast) return null;

  const activeReorder = reorders.find(
    r => r.skuId === forecast.skuId && r.locationId === forecast.locationId
      && (r.status === "ordered" || r.status === "overdue"),
  );

  const historyData = mockVelocityHistory(forecast.skuId, forecast.locationId);
  const isStale = syncFailed && forecast.locationId === "loc_2";
  const festivalApplied =
    festivalMode && (forecast.sku.category === "Dairy" || forecast.sku.category === "Instant Food");

  const reasoningText = festivalApplied
    ? `Diwali demand spike applied: velocity forecast increased +45% (25 Oct–5 Nov). Historical Diwali uplift for ${forecast.sku.name} at ${forecast.location.name} was 38–52%. ${forecast.reasoningText}`
    : forecast.reasoningText;

  const facts: { label: string; value: string; colored?: boolean }[] = [
    { label: "Days of cover", value: forecast.daysOfCover <= 0 ? "0d" : `${forecast.daysOfCover.toFixed(1)}d`, colored: true },
    { label: "Daily velocity", value: `${forecast.velocityPerDay.toFixed(1)}/day` },
    { label: "Stock on hand", value: String(forecast.stockOnHand) },
    { label: "Lead time", value: `${forecast.leadTimeDays}d` },
    { label: "Reorder by", value: daysFromNow(forecast.reorderByDate) <= 0 ? "Today" : formatDate(forecast.reorderByDate) },
    { label: "Suggested qty", value: forecast.suggestedReorderQty > 0 ? String(forecast.suggestedReorderQty) : "—" },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
        aria-hidden="true"
        onClick={() => setShowDetail(null)}
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${forecast.sku.name} detail`}
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-[var(--surface-0)] shadow-[var(--shadow-md)] border-l border-[var(--border)] animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-[var(--text-primary)] truncate">
              {forecast.sku.name}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {forecast.location.name} · {forecast.sku.category}
            </p>
          </div>
          <button
            aria-label="Close detail panel"
            onClick={() => setShowDetail(null)}
            className="rounded-[var(--radius)] p-1.5 text-[var(--text-muted)] hover:bg-[var(--surface-2)] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Status + confidence */}
          <div className="flex items-center gap-2 flex-wrap">
            <StatusBadge status={forecast.status} />
            <ConfidencePill confidence={forecast.confidence} />
            {isStale && (
              <span className="rounded-full bg-[var(--bg-warning)] border border-[var(--border-warning)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-warning)]">
                STALE DATA
              </span>
            )}
          </div>

          {/* Facts grid */}
          <div className="grid grid-cols-2 gap-px rounded-[var(--radius-lg)] border border-[var(--border)] overflow-hidden bg-[var(--border)]">
            {facts.map(({ label, value, colored }) => (
              <div key={label} className="bg-[var(--surface-0)] px-3 py-2.5">
                <p className={cn(
                  "text-[17px] font-bold tabular-nums leading-tight",
                  colored ? daysColor(forecast.daysOfCover) : "text-[var(--text-primary)]",
                )}>
                  {value}
                </p>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* 28-day chart */}
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              28-day velocity
            </p>
            <VelocityChart data={historyData} />
          </div>

          {/* Reasoning */}
          <div className={cn(
            "rounded-r-[var(--radius)] border-l-2 p-3 text-sm",
            festivalApplied
              ? "border-l-[var(--text-warning)] bg-[var(--bg-warning)]"
              : "border-l-[var(--text-accent)] bg-[var(--bg-accent)]",
          )}>
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Forecast reasoning
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed">{reasoningText}</p>
          </div>

          {/* Reorder section */}
          {activeReorder ? (
            <div className="rounded-[var(--radius)] border border-[var(--border-accent)] bg-[var(--bg-accent)] px-3 py-3 text-sm">
              <p className="font-semibold text-[var(--text-accent)]">Order placed</p>
              <p className="mt-0.5 text-[var(--text-secondary)]">
                {activeReorder.supplier ?? "—"} · {activeReorder.qty} units · Expected {formatDate(activeReorder.expectedDate)}
              </p>
            </div>
          ) : (
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Reorder
              </p>
              <div className="-mx-5">
                <ReorderForm forecast={forecast} />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
