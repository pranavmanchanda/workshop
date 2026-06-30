import { mockLocations } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import type { DataSourceStatus, DataSourceType } from "@/lib/types";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function sourceLabel(type: DataSourceType): string {
  if (type === "gofrugal") return "GoFrugal";
  if (type === "marg") return "Marg ERP";
  return "CSV upload";
}

function sourceIcon(type: DataSourceType) {
  if (type === "gofrugal") {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden>
        <rect width="16" height="16" rx="3" fill="var(--bg-accent)" />
        <path d="M4 8h8M8 4v8" stroke="var(--text-accent)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "marg") {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden>
        <rect width="16" height="16" rx="3" fill="var(--bg-success)" />
        <path d="M3 12L6 5l3 5 2-3 2 5" stroke="var(--text-success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect width="16" height="16" rx="3" fill="var(--bg-neutral)" />
      <path d="M4 4h8v2H4zM4 7h8v2H4zM4 10h5v2H4z" fill="var(--text-muted)" />
    </svg>
  );
}

function syncBadgeRole(status: DataSourceStatus): "success" | "accent" | "danger" {
  if (status === "connected") return "success";
  if (status === "syncing") return "accent";
  return "danger";
}

function syncBadgeLabel(status: DataSourceStatus): string {
  if (status === "connected") return "Connected";
  if (status === "syncing") return "Syncing";
  return "Needs attention";
}

function syncTimeLabel(lastSyncAt: string | null): string {
  if (!lastSyncAt) return "Never synced";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const syncDate = new Date(lastSyncAt);
  syncDate.setHours(0, 0, 0, 0);
  const diffDays = Math.round(
    (today.getTime() - syncDate.getTime()) / 86400000
  );
  if (diffDays === 0) return "Synced today";
  if (diffDays === 1) return "Synced yesterday";
  return `Synced ${diffDays} days ago`;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function StoresPage() {
  const atPlanLimit = false; // Swap to `true` once plan limit logic is wired

  return (
    <div className="space-y-6">
      {/* Heading row */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Stores</h1>
        <div className="relative">
          <Button
            variant="secondary"
            size="md"
            disabled={atPlanLimit}
            title={atPlanLimit ? "Upgrade to add more stores" : undefined}
          >
            Add store
          </Button>
        </div>
      </div>

      {/* Store grid */}
      {mockLocations.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] py-16 text-center">
          <svg className="h-10 w-10 text-[var(--text-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5A.75.75 0 0112.75 12h-1.5a.75.75 0 00-.75.75V21m-4.5 0H2.36A1.12 1.12 0 011.25 19.89V7.11c0-.35.16-.68.43-.89l8.25-6.19a1.12 1.12 0 011.34 0l8.25 6.19c.27.21.43.54.43.89V19.89A1.12 1.12 0 0121.64 21H13.5m-9 0V12.75" />
          </svg>
          <p className="text-sm font-medium text-[var(--text-primary)]">
            Add your first store to get started
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Connect a store to start tracking inventory and generating forecasts.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {mockLocations.map((loc) => {
            const ds = loc.dataSource;
            const needsAttention = ds?.status === "needs_attention";

            return (
              <div
                key={loc.id}
                className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] shadow-[var(--shadow-sm)] overflow-hidden"
              >
                {/* Danger banner */}
                {needsAttention && (
                  <div className="flex items-center gap-2 border-b border-[var(--border-danger)] bg-[var(--bg-danger)] px-4 py-2.5 text-xs text-[var(--text-danger)]">
                    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                      <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                    <span>
                      {ds?.issueCount ?? 0} {(ds?.issueCount ?? 0) === 1 ? "issue" : "issues"} found —{" "}
                      <a href="/data-health" className="underline hover:no-underline">
                        view in Data health
                      </a>
                    </span>
                  </div>
                )}

                {/* Card body */}
                <div className="flex flex-1 flex-col gap-3 p-4">
                  {/* Name + city */}
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">{loc.name}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{loc.city}</p>
                    {loc.gstin && (
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">GSTIN: {loc.gstin}</p>
                    )}
                  </div>

                  {/* Data source row */}
                  {ds ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {sourceIcon(ds.type)}
                      <span className="text-xs text-[var(--text-secondary)]">
                        {sourceLabel(ds.type)}
                      </span>
                      <Badge role={syncBadgeRole(ds.status)}>
                        {syncBadgeLabel(ds.status)}
                      </Badge>
                      <span className="text-xs text-[var(--text-muted)]">
                        {syncTimeLabel(ds.lastSyncAt)}
                      </span>
                    </div>
                  ) : (
                    <p className="text-xs text-[var(--text-muted)]">No data source connected</p>
                  )}

                  {/* Lead time */}
                  <p className="text-xs text-[var(--text-secondary)]">
                    Lead time:{" "}
                    <span className="font-medium text-[var(--text-primary)]">
                      {loc.defaultLeadTimeDays} days
                    </span>
                  </p>
                </div>

                {/* Card footer */}
                <div className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface-1)] px-4 py-2.5">
                  <Button variant="ghost" size="sm">
                    Resync
                  </Button>
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
