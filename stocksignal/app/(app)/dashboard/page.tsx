"use client";

import { useEffect } from "react";
import { mockChainMetrics, mockLocations, mockForecasts } from "@/lib/mock-data";
import { useStore } from "@/lib/store";
import { formatINR, cn } from "@/lib/utils";
import { ForecastBoard } from "@/components/dashboard/ForecastBoard";
import { SkuDetailPanel } from "@/components/dashboard/SkuDetailPanel";
import { SyncBanner } from "@/components/dashboard/SyncBanner";
import type { DashboardFilter } from "@/lib/types";

// ─── Metric card ──────────────────────────────────────────────────────────────

interface MetricCardClickProps {
  label: string;
  value: string | number;
  sub?: string;
  borderColor: string;
  valueColor: string;
  filter: DashboardFilter;
  active: boolean;
  onClick: () => void;
}

function ClickableMetricCard({
  label, value, sub, borderColor, valueColor, active, onClick,
}: MetricCardClickProps) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-lg)] border bg-[var(--surface-0)] p-4 text-left transition-all duration-150",
        "hover:shadow-[var(--shadow-md)] hover:-translate-y-px",
        active && "ring-2 ring-[var(--text-accent)] ring-offset-1",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent)]",
      )}
      style={{ borderColor: active ? "var(--text-accent)" : "var(--border)" }}
    >
      <span
        className="pointer-events-none absolute inset-y-0 left-0 w-[3px] rounded-l-[var(--radius-lg)]"
        style={{ background: borderColor }}
        aria-hidden
      />
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums leading-tight" style={{ color: valueColor }}>
        {value}
      </p>
      {sub && <p className="mt-0.5 text-xs text-[var(--text-muted)]">{sub}</p>}
    </button>
  );
}

// ─── Filter tabs ──────────────────────────────────────────────────────────────

const TAB_LABELS: Record<DashboardFilter, string> = {
  all:      "All",
  critical: "Critical",
  at_risk:  "At risk",
  watch:    "Watch",
  healthy:  "Healthy",
  slow:     "Slow movers",
  ordered:  "On order",
};

function tabCount(tab: DashboardFilter, locationId: string | null, userRole: "owner" | "manager", reordersLen: number): number {
  const managerStores = ["loc_2", "loc_3"];
  const fcs = mockForecasts.filter(fc => {
    if (userRole === "manager" && !managerStores.includes(fc.locationId)) return false;
    if (locationId && fc.locationId !== locationId) return false;
    return true;
  });
  if (tab === "ordered") return reordersLen;
  if (tab === "all")      return fcs.length;
  if (tab === "critical") return fcs.filter(f => f.status === "critical" || f.status === "out").length;
  if (tab === "at_risk")  return fcs.filter(f => f.status === "at_risk").length;
  if (tab === "watch")    return fcs.filter(f => f.status === "watch").length;
  if (tab === "healthy")  return fcs.filter(f => f.status === "healthy").length;
  if (tab === "slow")     return fcs.filter(f => f.velocityPerDay < 2).length;
  return 0;
}

// ─── Loading skeletons ────────────────────────────────────────────────────────

function LoadingSkeletons() {
  return (
    <div className="space-y-2 animate-pulse" aria-busy="true" aria-label="Loading forecasts">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-[60px] rounded-[var(--radius)] bg-[var(--surface-2)]" />
      ))}
    </div>
  );
}

// ─── First-run empty state ────────────────────────────────────────────────────

function FirstRunState() {
  const { setFirstRun } = useStore();
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] py-20 text-center px-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--surface-2)] text-[var(--text-muted)]">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
          <line x1="12" y1="22.08" x2="12" y2="12"/>
        </svg>
      </div>
      <div>
        <p className="text-base font-semibold text-[var(--text-primary)]">Connect your first store</p>
        <p className="mt-1 max-w-xs text-sm text-[var(--text-muted)] leading-relaxed">
          StockSignal needs your sales data to generate forecasts. Connect a POS system or upload a CSV to get started.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setFirstRun(false)}
          className="rounded-[var(--radius)] bg-[var(--text-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity min-h-[44px]"
        >
          Connect POS
        </button>
        <button
          className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-5 py-2.5 text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--surface-1)] transition-colors min-h-[44px]"
        >
          Upload CSV
        </button>
      </div>
    </div>
  );
}

// ─── Festival banner ──────────────────────────────────────────────────────────

function FestivalBanner() {
  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border-warning)] bg-[var(--bg-warning)] px-4 py-3 text-sm"
    >
      <span className="text-[var(--text-warning)]" aria-hidden>★</span>
      <div>
        <p className="font-semibold text-[var(--text-warning)]">Diwali demand spike active</p>
        <p className="mt-0.5 text-[var(--text-secondary)]">
          Velocity forecast increased 35–80% for Dairy &amp; Instant Food SKUs, 25 Oct–5 Nov.
          Reorder quantities adjusted.
        </p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const {
    selectedLocationId, filterStatus, setFilterStatus,
    festivalMode, toggleFestivalMode,
    userRole, toggleRole,
    firstRun, setFirstRun,
    isLoading,
    reorders, forecasts,
  } = useStore();

  // Keyboard shortcuts for demo modes
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "f") setFirstRun(!firstRun);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [firstRun, setFirstRun]);

  const activeOrdersCount = reorders.filter(r => r.status === "ordered" || r.status === "overdue").length;

  // Live metric values (filter-aware)
  const managerStores = ["loc_2", "loc_3"];
  const scopedForecasts = forecasts.filter(fc => {
    if (userRole === "manager" && !managerStores.includes(fc.locationId)) return false;
    if (selectedLocationId && fc.locationId !== selectedLocationId) return false;
    return true;
  });
  const criticalCount = scopedForecasts.filter(f => f.status === "critical" || f.status === "out").length;
  const atRiskCount = scopedForecasts.filter(f => f.status === "at_risk").length;

  const TABS = (["all", "critical", "at_risk", "watch", "healthy", "slow", "ordered"] as DashboardFilter[]);

  return (
    <div className="space-y-5">
      {/* Banners */}
      <SyncBanner />
      {festivalMode && <FestivalBanner />}

      {/* Metric cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <ClickableMetricCard
          label="Stockouts prevented"
          value={mockChainMetrics.stockoutsPrevented}
          sub="This week"
          borderColor="var(--text-success)"
          valueColor="var(--text-success)"
          filter="all"
          active={filterStatus === "all"}
          onClick={() => setFilterStatus("all")}
        />
        <ClickableMetricCard
          label="Critical / Out"
          value={criticalCount}
          sub="Action needed today"
          borderColor="var(--text-danger)"
          valueColor="var(--text-danger)"
          filter="critical"
          active={filterStatus === "critical"}
          onClick={() => setFilterStatus("critical")}
        />
        <ClickableMetricCard
          label="At risk"
          value={atRiskCount}
          sub="Order within 3 days"
          borderColor="var(--text-warning)"
          valueColor="var(--text-warning)"
          filter="at_risk"
          active={filterStatus === "at_risk"}
          onClick={() => setFilterStatus("at_risk")}
        />
        <ClickableMetricCard
          label="Cash in slow stock"
          value={formatINR(mockChainMetrics.cashInSlowStock)}
          sub="2 SKUs overstocked"
          borderColor="var(--border-strong)"
          valueColor="var(--text-primary)"
          filter="slow"
          active={filterStatus === "slow"}
          onClick={() => setFilterStatus("slow")}
        />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-sm font-semibold text-[var(--text-primary)]">Action board</h2>

        {/* Festival toggle */}
        <label
          className={cn(
            "flex cursor-pointer items-center gap-1.5 rounded-[var(--radius)] border px-3 py-1.5 text-xs font-medium transition-colors",
            festivalMode
              ? "border-[var(--border-warning)] bg-[var(--bg-warning)] text-[var(--text-warning)]"
              : "border-[var(--border)] bg-[var(--surface-0)] text-[var(--text-secondary)] hover:bg-[var(--surface-1)]",
          )}
        >
          <input
            type="checkbox"
            checked={festivalMode}
            onChange={toggleFestivalMode}
            className="sr-only"
            aria-label="Toggle Diwali demand spike mode"
          />
          <span aria-hidden>★</span>
          Diwali mode
        </label>

        {/* Role toggle */}
        <button
          onClick={toggleRole}
          title={userRole === "owner" ? "Switch to Manager view (Baner + Wakad only)" : "Switch to Owner view"}
          className={cn(
            "rounded-[var(--radius)] border px-3 py-1.5 text-xs font-medium transition-colors",
            userRole === "manager"
              ? "border-[var(--border-accent)] bg-[var(--bg-accent)] text-[var(--text-accent)]"
              : "border-[var(--border)] bg-[var(--surface-0)] text-[var(--text-secondary)] hover:bg-[var(--surface-1)]",
          )}
          aria-label={`Current role: ${userRole}. Click to toggle.`}
        >
          {userRole === "owner" ? "👁 Owner view" : "🔒 Manager view"}
        </button>

        {/* Demo: first-run toggle */}
        <button
          onClick={() => setFirstRun(!firstRun)}
          className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--surface-1)] transition-colors"
          aria-label="Toggle first-run empty state"
        >
          {firstRun ? "← Exit first-run" : "Empty state demo"}
        </button>
      </div>

      {/* Filter tabs */}
      <div
        className="flex overflow-x-auto gap-1.5 pb-0.5 scrollbar-none"
        role="tablist"
        aria-label="Filter forecasts by status"
      >
        {TABS.map(tab => {
          const count = tab === "ordered"
            ? activeOrdersCount
            : tabCount(tab, selectedLocationId, userRole, activeOrdersCount);
          const isActive = filterStatus === tab;
          return (
            <button
              key={tab}
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilterStatus(tab)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors min-h-[32px]",
                isActive
                  ? "border-[var(--tp,var(--text-primary))] bg-[var(--text-primary)] text-[var(--surface-0)]"
                  : "border-[var(--border)] bg-[var(--surface-0)] text-[var(--text-secondary)] hover:bg-[var(--surface-2)]",
              )}
            >
              {TAB_LABELS[tab]}
              <span
                className={cn(
                  "rounded-full px-1.5 py-px text-[10px] font-bold leading-none",
                  isActive ? "bg-white/20 text-white" : "bg-[var(--surface-2)] text-[var(--text-muted)]",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main content */}
      {firstRun ? (
        <FirstRunState />
      ) : isLoading ? (
        <LoadingSkeletons />
      ) : (
        <ForecastBoard />
      )}

      {/* SKU detail panel (portal-style overlay) */}
      <SkuDetailPanel />
    </div>
  );
}
