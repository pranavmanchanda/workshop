"use client";

import { useState } from "react";
import Link from "next/link";
import { mockForecasts } from "@/lib/mock-data";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ConfidencePill } from "@/components/ui/ConfidencePill";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { cn, formatDate, daysFromNow } from "@/lib/utils";
import type { Forecast, ForecastStatus } from "@/lib/types";

// ─── Tab definitions ──────────────────────────────────────────────────────────

type TabKey =
  | "all"
  | "at_risk"
  | "critical"
  | "watch"
  | "healthy"
  | "no_data"
  | "slow";

interface Tab {
  key: TabKey;
  label: string;
  emptyMessage: string;
}

const TABS: Tab[] = [
  { key: "all",     label: "All",              emptyMessage: "No forecasts found for this view." },
  { key: "at_risk", label: "At risk",           emptyMessage: "Nothing at risk — your best-sellers are covered." },
  { key: "critical",label: "Critical",          emptyMessage: "No critical items — great work staying ahead." },
  { key: "watch",   label: "Watch",             emptyMessage: "Nothing to watch right now." },
  { key: "healthy", label: "Healthy",           emptyMessage: "No healthy items in this view." },
  { key: "no_data", label: "Not enough data",   emptyMessage: "No low-confidence forecasts right now." },
  { key: "slow",    label: "Slow movers",       emptyMessage: "No slow movers detected." },
];

function tabFilter(fc: Forecast, tab: TabKey): boolean {
  switch (tab) {
    case "all":      return true;
    case "at_risk":  return fc.status === "at_risk";
    case "critical": return fc.status === "critical" || fc.status === "out";
    case "watch":    return fc.status === "watch";
    case "healthy":  return fc.status === "healthy";
    case "no_data":  return fc.confidence === "low";
    case "slow":     return fc.velocityPerDay < 2;
    default:         return true;
  }
}

// ─── Sorting ──────────────────────────────────────────────────────────────────

type SortKey = "daysOfCover" | "sku" | "location" | "status" | "velocity" | "stockout" | "confidence" | "reorderQty";
type SortDir = "asc" | "desc";

function compareForecast(a: Forecast, b: Forecast, key: SortKey, dir: SortDir): number {
  let cmp = 0;
  switch (key) {
    case "daysOfCover":  cmp = a.daysOfCover - b.daysOfCover; break;
    case "sku":          cmp = a.sku.name.localeCompare(b.sku.name); break;
    case "location":     cmp = a.location.name.localeCompare(b.location.name); break;
    case "status":       cmp = a.status.localeCompare(b.status); break;
    case "velocity":     cmp = a.velocityPerDay - b.velocityPerDay; break;
    case "stockout":     cmp = a.projectedStockoutDate.localeCompare(b.projectedStockoutDate); break;
    case "confidence": {
      const order = { high: 0, medium: 1, low: 2 };
      cmp = order[a.confidence] - order[b.confidence];
      break;
    }
    case "reorderQty":   cmp = a.suggestedReorderQty - b.suggestedReorderQty; break;
  }
  return dir === "asc" ? cmp : -cmp;
}

// ─── Days-of-cover color ──────────────────────────────────────────────────────

function docColor(days: number): string {
  if (days <= 0)  return "text-[var(--text-danger)] font-bold";
  if (days < 7)   return "text-[var(--text-danger)] font-semibold";
  if (days <= 14) return "text-[var(--text-warning)] font-semibold";
  return "text-[var(--text-success)] font-semibold";
}

// ─── Sort icon ────────────────────────────────────────────────────────────────

function SortIcon({ active, dir }: { active: boolean; dir: SortDir }) {
  return (
    <span className={cn("ml-1 inline-block transition-opacity", active ? "opacity-100" : "opacity-30")}>
      {active && dir === "desc" ? "↓" : "↑"}
    </span>
  );
}

// ─── Column header ────────────────────────────────────────────────────────────

interface ThProps {
  label: string;
  sortKey: SortKey;
  currentSort: SortKey;
  currentDir: SortDir;
  onSort: (k: SortKey) => void;
  align?: "left" | "right";
}

function Th({ label, sortKey, currentSort, currentDir, onSort, align = "left" }: ThProps) {
  return (
    <th
      className={cn(
        "px-3 py-2.5 text-xs font-medium text-[var(--text-muted)] cursor-pointer select-none hover:text-[var(--text-secondary)]",
        align === "right" ? "text-right" : "text-left",
      )}
      onClick={() => onSort(sortKey)}
    >
      {label}
      <SortIcon active={currentSort === sortKey} dir={currentDir} />
    </th>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ForecastsPage() {
  const selectedLocationId = useStore((s) => s.selectedLocationId);

  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [sortKey, setSortKey] = useState<SortKey>("daysOfCover");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const base: Forecast[] = selectedLocationId
    ? mockForecasts.filter((f) => f.locationId === selectedLocationId)
    : mockForecasts;

  const visible = base
    .filter((f) => tabFilter(f, activeTab))
    .sort((a, b) => compareForecast(a, b, sortKey, sortDir));

  const currentTab = TABS.find((t) => t.key === activeTab)!;

  return (
    <div className="space-y-4">
      {/* Filter tabs */}
      <div className="flex overflow-x-auto border-b border-[var(--border)]" role="tablist">
        {TABS.map((tab) => {
          const count = base.filter((f) => tabFilter(f, tab.key)).length;
          const isActive = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "border-[var(--text-accent)] text-[var(--text-accent)]"
                  : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]",
              )}
            >
              {tab.label}
              {count > 0 && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none",
                    isActive
                      ? "bg-[var(--bg-accent)] text-[var(--text-accent)]"
                      : "bg-[var(--surface-2)] text-[var(--text-muted)]",
                  )}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Empty state */}
      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-1)] py-16 text-center">
          <svg
            className="h-10 w-10 text-[var(--text-success)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-sm font-medium text-[var(--text-primary)]">
            {currentTab.emptyMessage}
          </p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-1)]">
                    <Th label="Product" sortKey="sku" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} />
                    <Th label="Store" sortKey="location" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} />
                    <Th label="Status" sortKey="status" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} />
                    <Th label="Days of cover" sortKey="daysOfCover" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} align="right" />
                    <Th label="Velocity" sortKey="velocity" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} align="right" />
                    <Th label="Stockout date" sortKey="stockout" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} />
                    <Th label="Confidence" sortKey="confidence" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} />
                    <Th label="Reorder qty" sortKey="reorderQty" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} align="right" />
                    <th className="px-3 py-2.5" />
                  </tr>
                </thead>
                <tbody>
                  {visible.map((fc, i) => {
                    const isLowConf = fc.confidence === "low";
                    return (
                      <tr
                        key={fc.id}
                        className={cn(
                          "transition-colors hover:bg-[var(--surface-1)]",
                          i < visible.length - 1 && "border-b border-[var(--border)]",
                          isLowConf && "opacity-80",
                        )}
                      >
                        {/* Product */}
                        <td className="px-3 py-3 max-w-[220px]">
                          <p className="font-medium text-[var(--text-primary)] truncate">
                            {fc.sku.name}
                          </p>
                          <p className="text-xs text-[var(--text-muted)] truncate">
                            {fc.sku.category}
                          </p>
                        </td>
                        {/* Store */}
                        <td className="px-3 py-3 text-[var(--text-secondary)] whitespace-nowrap">
                          {fc.location.name}
                        </td>
                        {/* Status */}
                        <td className="px-3 py-3">
                          <StatusBadge status={fc.status} />
                        </td>
                        {/* Days of cover */}
                        <td className={cn("px-3 py-3 text-right tabular-nums", docColor(fc.daysOfCover))}>
                          {fc.daysOfCover <= 0 ? "0" : fc.daysOfCover.toFixed(1)}d
                        </td>
                        {/* Velocity */}
                        <td className="px-3 py-3 text-right tabular-nums text-[var(--text-secondary)]">
                          {fc.velocityPerDay.toFixed(1)}/day
                        </td>
                        {/* Stockout date */}
                        <td className="px-3 py-3 text-[var(--text-secondary)] whitespace-nowrap">
                          {daysFromNow(fc.projectedStockoutDate) <= 0 ? (
                            <span className="text-[var(--text-danger)] font-medium">Overdue</span>
                          ) : (
                            formatDate(fc.projectedStockoutDate)
                          )}
                        </td>
                        {/* Confidence */}
                        <td className="px-3 py-3">
                          <ConfidencePill confidence={fc.confidence} />
                        </td>
                        {/* Reorder qty */}
                        <td className="px-3 py-3 text-right tabular-nums text-[var(--text-secondary)]">
                          {fc.suggestedReorderQty > 0 ? fc.suggestedReorderQty : "—"}
                        </td>
                        {/* Action */}
                        <td className="px-3 py-3">
                          <Link href={`/forecasts/${fc.id}`}>
                            <Button
                              size="sm"
                              variant={
                                fc.status === "critical" || fc.status === "out"
                                  ? "danger"
                                  : fc.status === "at_risk"
                                  ? "primary"
                                  : "secondary"
                              }
                            >
                              Reorder
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile stacked cards */}
          <div className="flex flex-col gap-3 md:hidden">
            {visible.map((fc) => {
              const isLowConf = fc.confidence === "low";
              return (
                <div
                  key={fc.id}
                  className={cn(
                    "rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] p-4",
                    isLowConf && "opacity-80",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-[var(--text-primary)]">
                        {fc.sku.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {fc.sku.category} · {fc.location.name}
                      </p>
                    </div>
                    <StatusBadge status={fc.status} />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
                    <span className={cn("tabular-nums", docColor(fc.daysOfCover))}>
                      {fc.daysOfCover <= 0 ? "0" : fc.daysOfCover.toFixed(1)}d left
                    </span>
                    <span>Stockout {formatDate(fc.projectedStockoutDate)}</span>
                    <ConfidencePill confidence={fc.confidence} />
                  </div>

                  <div className="mt-3 flex justify-end">
                    <Link href={`/forecasts/${fc.id}`}>
                      <Button
                        size="sm"
                        variant={
                          fc.status === "critical" || fc.status === "out"
                            ? "danger"
                            : fc.status === "at_risk"
                            ? "primary"
                            : "secondary"
                        }
                      >
                        Reorder
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
