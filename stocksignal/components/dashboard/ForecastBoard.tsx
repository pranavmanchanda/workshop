"use client";
import { useStore } from "@/lib/store";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/Button";
import { Sparkline } from "@/components/ui/Sparkline";
import { ReorderForm } from "./ReorderForm";
import { cn, formatDate, daysFromNow } from "@/lib/utils";
import type { Forecast, Reorder } from "@/lib/types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const STATUS_ORDER = ["out", "critical", "at_risk", "watch", "healthy"] as const;

function sortPriority(status: string) {
  return STATUS_ORDER.indexOf(status as (typeof STATUS_ORDER)[number]);
}

function daysColor(d: number) {
  if (d <= 0) return "text-[var(--text-danger)] font-bold";
  if (d < 14) return "text-[var(--text-danger)] font-semibold";
  if (d < 30) return "text-[var(--text-warning)] font-semibold";
  return "text-[var(--text-success)] font-semibold";
}

function rowBorderColor(status: string) {
  const map: Record<string, string> = {
    out:      "var(--text-danger)",
    critical: "var(--text-danger)",
    at_risk:  "var(--text-warning)",
    watch:    "var(--border-strong)",
    healthy:  "var(--text-success)",
  };
  return map[status] ?? "var(--border-strong)";
}

function rowBgClass(status: string) {
  if (status === "critical" || status === "out") return "bg-[var(--bg-danger)]/30";
  if (status === "at_risk") return "bg-[var(--bg-warning)]/20";
  return "";
}

function activeReorderFor(reorders: Reorder[], fc: Forecast) {
  return reorders.find(
    r => r.skuId === fc.skuId && r.locationId === fc.locationId
      && (r.status === "ordered" || r.status === "overdue"),
  );
}

// ─── Single row ───────────────────────────────────────────────────────────────

interface RowProps {
  forecast: Forecast;
  reorder: Reorder | undefined;
  isOpen: boolean;
  isSnoozed: boolean;
  isStale: boolean;
  festivalActive: boolean;
  onOpenForm: () => void;
  onOpenDetail: () => void;
  onSnooze: () => void;
}

function ForecastRow({
  forecast: fc, reorder, isOpen, isSnoozed, isStale, festivalActive,
  onOpenForm, onOpenDetail, onSnooze,
}: RowProps) {
  const festivalNote =
    festivalActive && (fc.sku.category === "Dairy" || fc.sku.category === "Instant Food");
  const reorderOverdue = reorder?.status === "overdue"
    || (reorder && daysFromNow(reorder.expectedDate) < 0);

  return (
    <div
      className={cn("border-b border-[var(--border)] last:border-b-0 transition-opacity", isSnoozed && "opacity-50")}
      style={{ borderLeft: `3px solid ${rowBorderColor(fc.status)}` }}
    >
      {/* Main row */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`${fc.sku.name} at ${fc.location.name} — ${fc.status}. Click for details.`}
        onClick={onOpenDetail}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpenDetail(); } }}
        className={cn(
          "grid items-center gap-3 px-4 py-3 cursor-pointer hover:bg-[var(--surface-1)] transition-colors",
          "grid-cols-[1fr_auto]",
          "md:grid-cols-[1fr_96px_64px_60px_72px_80px_96px]",
          rowBgClass(fc.status),
        )}
      >
        {/* SKU + store */}
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
            {fc.sku.name}
            {fc.confidence === "low" && (
              <span className="ml-1.5 rounded-full bg-[var(--surface-2)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                LOW CONF
              </span>
            )}
            {isStale && (
              <span className="ml-1.5 rounded-full bg-[var(--bg-warning)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-warning)]">
                STALE
              </span>
            )}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {fc.location.name} · {fc.sku.category}
          </p>
          {festivalNote && (
            <p className="mt-0.5 text-[10px] text-[var(--text-warning)] font-medium">
              ★ Diwali demand +45%
            </p>
          )}
          {/* Mobile-only inline stats */}
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 md:hidden">
            <StatusBadge status={fc.status} />
            <span className={cn("text-xs tabular-nums", daysColor(fc.daysOfCover))}>
              {fc.daysOfCover <= 0 ? "0d" : `${fc.daysOfCover.toFixed(1)}d`}
            </span>
            {reorder ? (
              <span className="text-xs font-semibold text-[var(--text-accent)]">On order</span>
            ) : (
              <button
                className="min-h-[44px] px-3 text-xs font-semibold text-[var(--text-accent)] touch-manipulation"
                onClick={(e) => { e.stopPropagation(); onOpenForm(); }}
                aria-label={`Open reorder form for ${fc.sku.name}`}
              >
                Reorder →
              </button>
            )}
          </div>
        </div>

        {/* Desktop-only columns */}
        <div className="hidden md:block"><StatusBadge status={fc.status} /></div>

        <div className="hidden md:block">
          <Sparkline data={fc.sparkData ?? [1, 1, 1, 1, 1, 1, 1]} />
        </div>

        <div className={cn("hidden md:block text-sm tabular-nums", daysColor(fc.daysOfCover))}>
          {fc.daysOfCover <= 0 ? "0d" : `${fc.daysOfCover.toFixed(1)}d`}
        </div>

        <div className="hidden md:block text-xs text-[var(--text-secondary)] tabular-nums">
          {daysFromNow(fc.reorderByDate) <= 0 ? (
            <span className="rounded-full bg-[var(--bg-danger)] border border-[var(--border-danger)] px-2 py-0.5 text-[var(--text-danger)] font-semibold">
              OVERDUE
            </span>
          ) : (
            formatDate(fc.reorderByDate)
          )}
        </div>

        <div className="hidden md:block text-xs tabular-nums text-[var(--text-muted)]">
          {fc.velocityPerDay.toFixed(1)}/day
        </div>

        {/* Action */}
        <div
          className="hidden md:flex items-center gap-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          {reorder ? (
            <span className={cn(
              "rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase",
              reorderOverdue
                ? "bg-[var(--bg-danger)] border-[var(--border-danger)] text-[var(--text-danger)]"
                : "bg-[var(--bg-accent)] border-[var(--border-accent)] text-[var(--text-accent)]",
            )}>
              {reorderOverdue ? "Overdue" : "On order"}
            </span>
          ) : (
            <Button
              size="sm"
              variant={fc.status === "critical" || fc.status === "out" ? "danger" : "secondary"}
              onClick={onOpenForm}
              aria-label={`Open reorder form for ${fc.sku.name}`}
            >
              {fc.status === "critical" || fc.status === "out" ? "Reorder now" : "Reorder"}
            </Button>
          )}
          <button
            title={isSnoozed ? "Unsnooze" : "Snooze 24h"}
            aria-label={isSnoozed ? `Unsnooze ${fc.sku.name}` : `Snooze ${fc.sku.name} for 24h`}
            onClick={onSnooze}
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--surface-2)] transition-colors text-xs min-h-[32px] min-w-[32px] flex items-center justify-center"
          >
            {isSnoozed ? "↺" : "z"}
          </button>
        </div>
      </div>

      {/* Inline reorder form */}
      {isOpen && !reorder && (
        <ReorderForm forecast={fc} />
      )}
    </div>
  );
}

// ─── Ordered section ──────────────────────────────────────────────────────────

function OrderedSection() {
  const { reorders, markReceived } = useStore();
  const active = reorders.filter(r => r.status === "ordered" || r.status === "overdue");
  if (active.length === 0) return null;

  return (
    <div className="mt-6">
      <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        On order ({active.length})
      </h3>
      <div className="space-y-2">
        {active.map(r => {
          const isOverdue = r.status === "overdue" || daysFromNow(r.expectedDate) < 0;
          return (
            <div
              key={r.id}
              className={cn(
                "flex items-center gap-3 rounded-[var(--radius)] border px-4 py-3",
                isOverdue
                  ? "border-[var(--border-danger)] bg-[var(--bg-danger)]"
                  : "border-[var(--border)] bg-[var(--surface-0)]",
              )}
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{r.sku.name}</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {r.location.name} · {r.qty} units
                  {r.supplier ? ` · ${r.supplier}` : ""}
                </p>
                {isOverdue ? (
                  <p className="mt-0.5 text-xs font-semibold text-[var(--text-danger)]">
                    Delivery overdue since {formatDate(r.expectedDate)}
                  </p>
                ) : (
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    Expected {formatDate(r.expectedDate)}
                  </p>
                )}
              </div>
              {isOverdue && (
                <span className="shrink-0 rounded-full border border-[var(--border-danger)] bg-[var(--bg-danger)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--text-danger)]">
                  Overdue
                </span>
              )}
              <Button size="sm" variant="secondary" onClick={() => markReceived(r.id)}>
                Mark received
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Board ────────────────────────────────────────────────────────────────────

export function ForecastBoard() {
  const {
    forecasts, reorders, selectedLocationId, filterStatus,
    festivalMode, syncFailed, userRole,
    snoozed, snoozeToggle, openReorderForm, setOpenReorderForm,
    setShowDetail,
  } = useStore();

  // Apply role, location and status filters
  const managerStores = ["loc_2", "loc_3"];
  const visible = forecasts
    .filter(fc => {
      if (userRole === "manager" && !managerStores.includes(fc.locationId)) return false;
      if (selectedLocationId && fc.locationId !== selectedLocationId) return false;
      return true;
    })
    .filter(fc => {
      const ro = activeReorderFor(reorders, fc);
      if (filterStatus === "ordered") return !!ro;
      if (ro) return false; // already ordered — hide from action lists
      if (filterStatus === "all") return true;
      if (filterStatus === "critical") return fc.status === "critical" || fc.status === "out";
      if (filterStatus === "at_risk") return fc.status === "at_risk";
      if (filterStatus === "watch") return fc.status === "watch";
      if (filterStatus === "healthy") return fc.status === "healthy";
      if (filterStatus === "slow") return fc.velocityPerDay < 2;
      return true;
    })
    .sort((a, b) => sortPriority(a.status) - sortPriority(b.status));

  if (visible.length === 0) {
    return (
      <>
        <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] py-16 text-center">
          <svg className="h-10 w-10 text-[var(--text-success)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm font-medium text-[var(--text-primary)]">
            {filterStatus === "ordered" ? "No active orders" : "All caught up — no items need attention right now"}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {filterStatus !== "all" ? "Try switching to 'All' to see the full picture." : ""}
          </p>
        </div>
        <OrderedSection />
      </>
    );
  }

  return (
    <>
      {/* Desktop column headers */}
      <div className="mb-1 hidden md:grid grid-cols-[1fr_96px_64px_60px_72px_80px_96px] items-center gap-3 px-4 py-2 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
        <span>SKU / Store</span>
        <span>Status</span>
        <span>Trend</span>
        <span>Cover</span>
        <span>Reorder by</span>
        <span>Velocity</span>
        <span></span>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)]">
        {visible.map(fc => {
          const reorder = activeReorderFor(reorders, fc);
          const isStale = syncFailed && fc.locationId === "loc_2";
          return (
            <ForecastRow
              key={fc.id}
              forecast={fc}
              reorder={reorder}
              isOpen={openReorderForm === fc.id}
              isSnoozed={snoozed.includes(fc.id)}
              isStale={isStale}
              festivalActive={festivalMode}
              onOpenForm={() => setOpenReorderForm(openReorderForm === fc.id ? null : fc.id)}
              onOpenDetail={() => setShowDetail(fc.id)}
              onSnooze={() => snoozeToggle(fc.id)}
            />
          );
        })}
      </div>

      <OrderedSection />
    </>
  );
}
