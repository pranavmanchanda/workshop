"use client";

import { useState } from "react";
import { mockSyncStatuses } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import type { DataSourceType, DataSourceStatus } from "@/lib/types";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function sourceLabel(type: DataSourceType): string {
  if (type === "gofrugal") return "GoFrugal";
  if (type === "marg") return "Marg ERP";
  return "CSV upload";
}

function sourceBadgeRole(type: DataSourceType): "accent" | "success" | "neutral" {
  if (type === "gofrugal") return "accent";
  if (type === "marg") return "success";
  return "neutral";
}

function statusBadgeRole(status: DataSourceStatus): "success" | "accent" | "danger" {
  if (status === "connected") return "success";
  if (status === "syncing") return "accent";
  return "danger";
}

function statusBadgeLabel(status: DataSourceStatus): string {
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
  if (diffDays === 0) return "Last synced today";
  if (diffDays === 1) return "Last synced yesterday";
  return `Last synced ${diffDays} days ago`;
}

// ─── Issue table ──────────────────────────────────────────────────────────────

interface Issue {
  row: number;
  field: string;
  reason: string;
}

function IssuesTable({ issues }: { issues: Issue[] }) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius)] border border-[var(--border)]">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-[var(--border)] bg-[var(--surface-1)]">
            <th className="px-3 py-2 text-left font-medium text-[var(--text-muted)]">Row</th>
            <th className="px-3 py-2 text-left font-medium text-[var(--text-muted)]">Field</th>
            <th className="px-3 py-2 text-left font-medium text-[var(--text-muted)]">Reason</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((issue, i) => (
            <tr
              key={i}
              className={i < issues.length - 1 ? "border-b border-[var(--border)]" : ""}
            >
              <td className="px-3 py-2 tabular-nums text-[var(--text-secondary)]">{issue.row}</td>
              <td className="px-3 py-2 font-mono text-[var(--text-secondary)]">{issue.field}</td>
              <td className="px-3 py-2 text-[var(--text-secondary)]">{issue.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Store card ───────────────────────────────────────────────────────────────

interface StoreCardProps {
  locationName: string;
  sourceType: DataSourceType;
  status: DataSourceStatus;
  lastSyncAt: string | null;
  issueCount: number;
  issues: Issue[];
}

function StoreHealthCard({
  locationName,
  sourceType,
  status,
  lastSyncAt,
  issueCount,
  issues,
}: StoreCardProps) {
  const needsAttention = status === "needs_attention";
  const [expanded, setExpanded] = useState(needsAttention);

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] shadow-[var(--shadow-sm)]">
      {/* Header band for needs_attention */}
      {needsAttention && (
        <div className="flex items-center gap-2 border-b border-[var(--border-warning)] bg-[var(--bg-warning)] px-4 py-2.5 text-xs text-[var(--text-warning)]">
          <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          <span>
            Sync failed — last successful sync{" "}
            {lastSyncAt ? formatDate(lastSyncAt) : "unknown"}.
            Retry or upload a CSV file as fallback.
          </span>
        </div>
      )}

      {/* Card body */}
      <div className="p-4">
        {/* Store header row */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-[var(--text-primary)]">{locationName}</span>
          <Badge role={sourceBadgeRole(sourceType)}>{sourceLabel(sourceType)}</Badge>
          <Badge role={statusBadgeRole(status)}>{statusBadgeLabel(status)}</Badge>
          <span className="ml-auto text-xs text-[var(--text-muted)]">
            {syncTimeLabel(lastSyncAt)}
          </span>
        </div>

        {/* Status body */}
        <div className="mt-3">
          {!needsAttention && issueCount === 0 ? (
            <div className="flex items-center gap-2 text-sm text-[var(--text-success)]">
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
              </svg>
              Connected — no issues
            </div>
          ) : null}

          {/* Issues table with expand/collapse */}
          {issueCount > 0 && (
            <div className="mt-2 space-y-2">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-danger)] hover:underline"
                aria-expanded={expanded}
              >
                <svg
                  className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-90" : ""}`}
                  viewBox="0 0 12 12"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M4 2.5l4 3.5-4 3.5V2.5z" />
                </svg>
                {issueCount} {issueCount === 1 ? "issue" : "issues"} found
              </button>

              {expanded && <IssuesTable issues={issues} />}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <Button variant="primary" size="sm">
            Resync now
          </Button>
          <Button variant="ghost" size="sm">
            Upload CSV
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DataHealthPage() {
  const now = new Date();
  const lastUpdated = now.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  const connectedCount = mockSyncStatuses.filter(
    (s) => s.status === "connected" || s.status === "syncing"
  ).length;
  const needsAttentionCount = mockSyncStatuses.filter(
    (s) => s.status === "needs_attention"
  ).length;

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Data health</h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Updated {lastUpdated}
          </p>
        </div>
      </div>

      {/* Summary row */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-3 py-2 text-sm shadow-[var(--shadow-sm)]">
          <span className="font-medium text-[var(--text-primary)]">{connectedCount}</span>
          <span className="text-[var(--text-secondary)]">
            {connectedCount === 1 ? "store" : "stores"} connected
          </span>
        </div>

        {needsAttentionCount > 0 && (
          <div className="flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border-danger)] bg-[var(--bg-danger)] px-3 py-2 text-sm shadow-[var(--shadow-sm)]">
            <Badge role="danger">{needsAttentionCount}</Badge>
            <span className="text-[var(--text-danger)]">
              {needsAttentionCount === 1 ? "store needs" : "stores need"} attention
            </span>
          </div>
        )}
      </div>

      {/* Per-store cards */}
      <div className="space-y-4">
        {mockSyncStatuses.map((sync) => (
          <StoreHealthCard
            key={sync.locationId}
            locationName={sync.locationName}
            sourceType={sync.sourceType}
            status={sync.status}
            lastSyncAt={sync.lastSyncAt}
            issueCount={sync.issueCount}
            issues={sync.issues}
          />
        ))}
      </div>

      {/* Bottom note */}
      <div className="flex items-start gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] px-4 py-3 text-xs text-[var(--text-muted)]">
        <svg className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-accent)]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
        </svg>
        <span>
          If a sync fails, your last good data is retained. Forecasts for affected stores are
          marked stale.
        </span>
      </div>
    </div>
  );
}
