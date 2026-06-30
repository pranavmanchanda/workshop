"use client";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/Button";

export function SyncBanner() {
  const { syncFailed, setSyncFailed, selectedLocationId, setLoading } = useStore();

  const affectedByFilter =
    syncFailed && (selectedLocationId === null || selectedLocationId === "loc_2");

  if (!affectedByFilter) return null;

  function handleRetry() {
    setLoading(true);
    setSyncFailed(false);
    setTimeout(() => setLoading(false), 1500);
  }

  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border-danger)] bg-[var(--bg-danger)] px-4 py-3 text-sm"
    >
      <svg
        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-danger)]"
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
      <div className="flex-1">
        <p className="font-semibold text-[var(--text-danger)]">
          Baner sync failed — data is 31 hours stale
        </p>
        <p className="mt-0.5 text-[var(--text-secondary)]">
          Last successful sync: 28 Jun 11:52 PM · Forecasts for this store may be inaccurate
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Button size="sm" variant="danger" onClick={handleRetry}>
            Retry sync
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setSyncFailed(false)}>
            Dismiss
          </Button>
        </div>
      </div>
    </div>
  );
}
