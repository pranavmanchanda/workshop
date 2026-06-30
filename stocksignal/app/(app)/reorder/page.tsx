"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { cn, formatDate, daysFromNow } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import type { Forecast, Reorder } from "@/lib/types";

// ─── Inline order form ────────────────────────────────────────────────────────

interface OrderFormProps {
  forecast: Forecast;
  onDismiss: () => void;
}

function OrderForm({ forecast, onDismiss }: OrderFormProps) {
  const { markOrdered } = useStore();
  const [qty, setQty] = useState(String(forecast.suggestedReorderQty));
  const [supplier, setSupplier] = useState("");
  const [expectedDate, setExpectedDate] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsedQty = Math.max(1, parseInt(qty, 10) || forecast.suggestedReorderQty);
    markOrdered(
      forecast.id,
      parsedQty,
      supplier.trim() || undefined,
      expectedDate || undefined,
    );
    onDismiss();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] p-4"
      aria-label={`Order form for ${forecast.sku.name}`}
    >
      <p className="mb-3 text-xs font-medium text-[var(--text-secondary)]">
        Confirm order details
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <Input
          label="Qty"
          type="number"
          min={1}
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />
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
      </div>
      <div className="mt-3 flex gap-2">
        <Button type="submit" variant="primary" size="sm">
          Confirm order
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onDismiss}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ─── Forecast item (needs ordering) ──────────────────────────────────────────

interface ForecastItemProps {
  forecast: Forecast;
}

function ForecastItem({ forecast }: ForecastItemProps) {
  const { updateForecastQty } = useStore();
  const [formOpen, setFormOpen] = useState(false);
  const [editQty, setEditQty] = useState(String(forecast.suggestedReorderQty));
  const reorderDays = daysFromNow(forecast.reorderByDate);
  const isPast = reorderDays < 0;

  function handleQtyBlur() {
    const n = parseInt(editQty, 10);
    if (!isNaN(n) && n > 0) updateForecastQty(forecast.id, n);
  }

  return (
    <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] p-4 shadow-[var(--shadow-sm)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        {/* Left: SKU info */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/forecasts/${forecast.id}`}
              className="font-medium text-[var(--text-primary)] hover:text-[var(--text-accent)] hover:underline"
            >
              {forecast.sku.name}
            </Link>
            <Badge role={forecast.status === "critical" ? "danger" : "warning"}>
              {forecast.status === "critical" ? "Critical" : "At risk"}
            </Badge>
          </div>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {forecast.location.name}
          </p>
        </div>

        {/* Right: reorder-by date */}
        <div className="text-right">
          <p className="text-xs text-[var(--text-muted)]">Reorder by</p>
          <p
            className={cn(
              "text-sm font-medium",
              isPast ? "text-[var(--text-danger)]" : "text-[var(--text-primary)]",
            )}
          >
            {formatDate(forecast.reorderByDate)}
            {isPast && (
              <span className="ml-1 text-xs font-normal">
                ({Math.abs(reorderDays)}d overdue)
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Qty + action row */}
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <div className="w-28">
          <label className="mb-1 block text-xs text-[var(--text-muted)]">
            Suggested qty
          </label>
          <input
            type="number"
            min={1}
            value={editQty}
            onChange={(e) => setEditQty(e.target.value)}
            onBlur={handleQtyBlur}
            aria-label={`Suggested quantity for ${forecast.sku.name}`}
            className="h-8 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-2 text-sm text-[var(--text-primary)] outline-none hover:border-[var(--border-strong)] focus:shadow-[var(--ring)]"
          />
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setFormOpen((v) => !v)}
          aria-expanded={formOpen}
        >
          {formOpen ? "Cancel" : "Mark as ordered"}
        </Button>
      </div>

      {formOpen && (
        <OrderForm forecast={forecast} onDismiss={() => setFormOpen(false)} />
      )}
    </div>
  );
}

// ─── Reorder item (awaiting delivery) ────────────────────────────────────────

interface ReorderItemProps {
  reorder: Reorder;
}

function ReorderItem({ reorder }: ReorderItemProps) {
  const { markReceived } = useStore();
  const isOverdue = reorder.status === "overdue";

  return (
    <div
      className={cn(
        "rounded-[var(--radius)] border bg-[var(--surface-0)] p-4 shadow-[var(--shadow-sm)]",
        isOverdue ? "border-[var(--border-danger)]" : "border-[var(--border)]",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[var(--text-primary)]">
              {reorder.sku.name}
            </span>
            {isOverdue && (
              <Badge role="danger">Delivery overdue — check status</Badge>
            )}
          </div>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {reorder.location.name}
          </p>
          <div className="mt-1 flex flex-wrap gap-3 text-xs text-[var(--text-secondary)]">
            <span>{reorder.qty} units</span>
            {reorder.supplier && <span>via {reorder.supplier}</span>}
            <span>
              Expected{" "}
              <span
                className={cn(
                  isOverdue && "font-medium text-[var(--text-danger)]",
                )}
              >
                {formatDate(reorder.expectedDate)}
              </span>
            </span>
          </div>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => markReceived(reorder.id)}
        >
          Mark as received
        </Button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ReorderPage() {
  const { forecasts, reorders } = useStore();

  // Forecasts that need ordering: at_risk or critical (or out) with no active reorder
  const activeReorderKeys = new Set(
    reorders
      .filter((r) => r.status === "ordered" || r.status === "overdue")
      .map((r) => `${r.skuId}::${r.locationId}`),
  );

  const needsOrdering = forecasts.filter(
    (f) =>
      (f.status === "at_risk" || f.status === "critical" || f.status === "out") &&
      !activeReorderKeys.has(`${f.skuId}::${f.locationId}`),
  );

  // Group by location name
  const byLocation = needsOrdering.reduce<Record<string, Forecast[]>>((acc, f) => {
    const key = f.location.name;
    if (!acc[key]) acc[key] = [];
    acc[key].push(f);
    return acc;
  }, {});

  const locationGroups = Object.entries(byLocation).sort(([a], [b]) =>
    a.localeCompare(b),
  );

  // Ordered / overdue reorders
  const awaitingDelivery = reorders.filter(
    (r) => r.status === "ordered" || r.status === "overdue",
  );

  // History (received)
  const received = reorders.filter((r) => r.status === "received");

  const pendingCount = needsOrdering.length;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Page heading */}
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">
          To reorder
        </h1>
        {pendingCount > 0 && (
          <Badge role="danger">{pendingCount}</Badge>
        )}
      </div>

      {/* ── Section 1: Needs ordering ── */}
      <section aria-labelledby="needs-ordering-heading">
        <h2
          id="needs-ordering-heading"
          className="mb-3 text-sm font-medium text-[var(--text-secondary)]"
        >
          Needs ordering
        </h2>

        {locationGroups.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-[var(--radius)] border border-[var(--border-success)] bg-[var(--bg-success)] px-6 py-8 text-center">
            <span className="text-2xl" aria-hidden="true">✓</span>
            <p className="font-medium text-[var(--text-success)]">
              All caught up — nothing to reorder today
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {locationGroups.map(([locationName, items]) => (
              <div key={locationName}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {locationName}
                </p>
                <div className="space-y-2">
                  {items.map((f) => (
                    <ForecastItem key={f.id} forecast={f} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Divider */}
      <hr className="border-[var(--border)]" />

      {/* ── Section 2: Ordered, awaiting delivery ── */}
      <section aria-labelledby="awaiting-delivery-heading">
        <h2
          id="awaiting-delivery-heading"
          className="mb-3 text-sm font-medium text-[var(--text-secondary)]"
        >
          Ordered, awaiting delivery
        </h2>

        {awaitingDelivery.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">
            No pending orders.
          </p>
        ) : (
          <div className="space-y-2">
            {awaitingDelivery.map((r) => (
              <ReorderItem key={r.id} reorder={r} />
            ))}
          </div>
        )}
      </section>

      {/* Divider */}
      {received.length > 0 && (
        <>
          <hr className="border-[var(--border)]" />

          {/* ── Reorder history ── */}
          <section aria-labelledby="reorder-history-heading">
            <h2
              id="reorder-history-heading"
              className="mb-3 text-sm font-medium text-[var(--text-muted)]"
            >
              Reorder history
            </h2>
            <div className="space-y-1">
              {received.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius)] px-3 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--surface-1)]"
                >
                  <span>
                    {r.sku.name}{" "}
                    <span className="text-xs">— {r.location.name}</span>
                  </span>
                  <span className="text-xs">
                    {r.qty} units · received{" "}
                    {r.receivedAt ? formatDate(r.receivedAt) : ""}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
