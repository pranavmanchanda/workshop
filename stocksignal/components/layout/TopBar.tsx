"use client";
import { usePathname } from "next/navigation";
import { mockLocations } from "@/lib/mock-data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import Link from "next/link";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard":   "Dashboard",
  "/forecasts":   "Forecasts",
  "/reorder":     "To reorder",
  "/stores":      "Stores",
  "/data-health": "Data health",
  "/settings":    "Settings",
  "/team":        "Team",
  "/billing":     "Billing",
};

export function TopBar() {
  const pathname = usePathname();
  const { selectedLocationId, setSelectedLocation } = useStore();

  const base = "/" + (pathname.split("/")[1] ?? "");
  const title = PAGE_TITLES[base] ?? "StockSignal";

  return (
    <header className="sticky top-0 z-10 flex h-[var(--topbar-h)] items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface-0)] px-5">
      {/* Mobile logo */}
      <div className="flex items-center gap-2 md:hidden">
        <span className="flex h-6 w-6 items-center justify-center rounded bg-[var(--text-accent)] text-white text-[10px] font-bold">SS</span>
        <span className="text-sm font-semibold text-[var(--text-primary)]">StockSignal</span>
      </div>

      <h1 className="hidden md:block text-base font-semibold text-[var(--text-primary)]">{title}</h1>

      <div className="flex items-center gap-3 ml-auto">
        {/* Store filter */}
        <select
          value={selectedLocationId ?? ""}
          onChange={e => setSelectedLocation(e.target.value || null)}
          className="h-8 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-2.5 text-xs text-[var(--text-primary)] outline-none focus:shadow-[var(--ring)]"
        >
          <option value="">All stores</option>
          {mockLocations.map(l => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>

        {/* Sync status dot */}
        <button
          className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          title="Data synced today"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--text-success)]" />
          Synced
        </button>
      </div>
    </header>
  );
}
