"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import type { Forecast } from "@/lib/types";

interface ReorderFormProps {
  forecast: Forecast;
}

function coverClass(days: number) {
  if (days >= 30) return "bg-[var(--bg-success)] border-[var(--border-success)] text-[var(--text-success)]";
  if (days >= 14) return "bg-[var(--bg-warning)] border-[var(--border-warning)] text-[var(--text-warning)]";
  return "bg-[var(--bg-danger)] border-[var(--border-danger)] text-[var(--text-danger)]";
}

export function ReorderForm({ forecast }: ReorderFormProps) {
  const { markOrdered, setPendingQty, pendingQtys } = useStore();
  const [qty, setQty] = useState(
    String(pendingQtys[forecast.id] ?? forecast.suggestedReorderQty),
  );
  const [supplier, setSupplier] = useState(forecast.sku.category === "Dairy" ? "Amul Distributor Pune" : "");
  const defaultDate = new Date(Date.now() + forecast.leadTimeDays * 86400000)
    .toISOString()
    .slice(0, 10);
  const [expectedDate, setExpectedDate] = useState(defaultDate);

  const parsedQty = Math.max(0, parseInt(qty, 10) || 0);
  const projectedDays = parsedQty > 0
    ? Math.round((forecast.stockOnHand + parsedQty) / forecast.velocityPerDay)
    : Math.round(forecast.stockOnHand / forecast.velocityPerDay);

  function handleQtyChange(v: string) {
    setQty(v);
    const n = parseInt(v, 10);
    if (!isNaN(n)) setPendingQty(forecast.id, n);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (parsedQty < 1) return;
    markOrdered(forecast.id, parsedQty, supplier.trim() || undefined, expectedDate || undefined);
  }

  return (
    <form
      onSubmit={handleSubmit}
      onClick={(e) => e.stopPropagation()}
      className="border-t border-[var(--border)] bg-[var(--surface-1)] px-4 py-4"
      aria-label={`Reorder form for ${forecast.sku.name}`}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_1fr_auto_auto]">
        <div className="flex flex-col gap-1.5">
          <Input
            label="Qty to order"
            type="number"
            min={1}
            value={qty}
            onChange={(e) => handleQtyChange(e.target.value)}
          />
          <span
            className={cn(
              "inline-flex items-center gap-1 self-start rounded-full border px-2 py-0.5 text-[11px] font-medium",
              coverClass(projectedDays),
            )}
          >
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><polyline points="10 2 5 7 2 4"/></svg>
            {projectedDays}d projected cover
          </span>
        </div>

        <Input
          label="Supplier (optional)"
          type="text"
          placeholder="e.g. Amul Distributor"
          value={supplier}
          onChange={(e) => setSupplier(e.target.value)}
        />

        <Input
          label="Expected delivery"
          type="date"
          value={expectedDate}
          onChange={(e) => setExpectedDate(e.target.value)}
        />

        <Button
          type="submit"
          variant={forecast.status === "critical" || forecast.status === "out" ? "primary" : "primary"}
          size="sm"
          disabled={parsedQty < 1}
          className="mt-[22px] self-start"
        >
          Confirm order
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="mt-[22px] self-start"
          onClick={(e) => {
            e.stopPropagation();
            useStore.getState().setOpenReorderForm(null);
          }}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
