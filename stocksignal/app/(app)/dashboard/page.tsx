"use client";

import Link from "next/link";
import { mockChainMetrics, mockLocations, mockForecasts } from "@/lib/mock-data";
import { MetricCard } from "@/components/ui/MetricCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { formatINR, formatDate, daysFromNow } from "@/lib/utils";
import type { Forecast } from "@/lib/types";

function staleBanner(): string | null {
  const oneDayAgo = new Date();
  oneDayAgo.setDate(oneDayAgo.getDate() - 1);
  const stale = mockLocations.filter((loc) => {
    const last = loc.dataSource?.lastSyncAt;
    if (!last) return true;
    return new Date(last) < oneDayAgo;
  });
  if (stale.length === 0) return null;
  if (stale.length === 1) return `Data from ${stale[0]!.name} is more than 1 day old — check your sync settings.`;
  return `Data from ${stale.length} branches (${stale.map((l) => l.name).join(", ")}) is more than 1 day old.`;
}

function daysColor(days: number): string {
  if (days <= 0) return "text-[var(--text-danger)] font-bold";
  if (days < 7) return "text-[var(--text-danger)] font-semibold";
  if (days <= 14) return "text-[var(--text-warning)] font-semibold";
  return "text-[var(--text-primary)] font-semibold";
}

export default function DashboardPage() {
  const selectedLocationId = useStore((s) => s.selectedLocationId);

  const allForecasts: Forecast[] = mockForecasts;

  const filtered = selectedLocationId
    ? allForecasts.filter((f) => f.locationId === selectedLocationId)
    : allForecasts;

  const atRiskCount = filtered.filter((f) => f.status === "at_risk").length;
  const criticalCount = filtered.filter(
    (f) => f.status === "critical" || f.status === "out"
  ).length;

  const urgentForecasts = filtered
    .filter((f) =>
      f.status === "critical" || f.status === "at_risk" || f.status === "out"
    )
    .sort((a, b) => a.daysOfCover - b.daysOfCover);

  const staleMessage = staleBanner();

  return (
    <div className="space-y-6">
      {/* Stale data banner */}
      {staleMessage && (
        <div
          className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border-warning)] bg-[var(--bg-warning)] px-4 py-3 text-sm text-[var(--text-warning)]"
          role="alert"
        >
          <svg
            className="mt-0.5 h-4 w-4 shrink-0"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden
          >
            <path
              fillRule="evenodd"
              d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z"
              clipRule="evenodd"
            />
          </svg>
          <span>{staleMessage}</span>
        </div>
      )}

      {/* Metric cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Stockouts prevented this month"
          value={mockChainMetrics.stockoutsPrevented}
          role="success"
        />
        <MetricCard
          label="At risk now"
          value={atRiskCount}
          role="warning"
        />
        <MetricCard
          label="Critical now"
          value={criticalCount}
          role="danger"
        />
        <MetricCard
          label="Cash in slow stock"
          value={formatINR(mockChainMetrics.cashInSlowStock)}
          role="neutral"
        />
      </div>

      {/* At-risk section */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            At-risk items
          </h2>
          <Link
            href="/forecasts"
            className="text-sm text-[var(--text-accent)] hover:underline"
          >
            Review all →
          </Link>
        </div>

        {urgentForecasts.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-1)] py-14 text-center">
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
              All clear — your best-sellers are covered
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              No critical or at-risk items right now.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] md:block">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-1)]">
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-[var(--text-muted)]">
                      Status
                    </th>
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-[var(--text-muted)]">
                      Product
                    </th>
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-[var(--text-muted)]">
                      Store
                    </th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-[var(--text-muted)]">
                      Days of cover
                    </th>
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-[var(--text-muted)]">
                      Stockout date
                    </th>
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-[var(--text-muted)]">
                      Reorder by
                    </th>
                    <th className="px-4 py-2.5" />
                  </tr>
                </thead>
                <tbody>
                  {urgentForecasts.map((fc, i) => (
                    <tr
                      key={fc.id}
                      className={
                        i < urgentForecasts.length - 1
                          ? "border-b border-[var(--border)]"
                          : ""
                      }
                    >
                      <td className="px-4 py-3">
                        <StatusBadge status={fc.status} />
                      </td>
                      <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                        {fc.sku.name}
                      </td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">
                        {fc.location.name}
                      </td>
                      <td className={`px-4 py-3 text-right tabular-nums ${daysColor(fc.daysOfCover)}`}>
                        {fc.daysOfCover <= 0 ? "0" : fc.daysOfCover.toFixed(1)}d
                      </td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">
                        {formatDate(fc.projectedStockoutDate)}
                      </td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">
                        {daysFromNow(fc.reorderByDate) <= 0 ? (
                          <span className="text-[var(--text-danger)] font-medium">
                            Today
                          </span>
                        ) : (
                          formatDate(fc.reorderByDate)
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Link href={`/forecasts/${fc.id}`}>
                          <Button size="sm" variant="primary">
                            Reorder
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked cards */}
            <div className="flex flex-col gap-3 md:hidden">
              {urgentForecasts.map((fc) => (
                <div
                  key={fc.id}
                  className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-[var(--text-primary)]">
                        {fc.sku.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {fc.location.name}
                      </p>
                    </div>
                    <StatusBadge status={fc.status} />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className={`text-sm tabular-nums ${daysColor(fc.daysOfCover)}`}>
                      {fc.daysOfCover <= 0 ? "0" : fc.daysOfCover.toFixed(1)} days left
                    </span>
                    <Link href={`/forecasts/${fc.id}`}>
                      <Button size="sm" variant="primary">
                        Reorder
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
