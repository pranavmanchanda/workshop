"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { useStore } from "@/lib/store";
import { mockVelocityHistory } from "@/lib/mock-data";
import { cn, formatDate, daysFromNow } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ConfidencePill } from "@/components/ui/ConfidencePill";
import { Input } from "@/components/ui/Input";

// ─── Inline mark-as-ordered form ──────────────────────────────────────────────

interface OrderFormProps {
  forecastId: string;
  defaultQty: number;
  onDismiss: () => void;
}

function OrderForm({ forecastId, defaultQty, onDismiss }: OrderFormProps) {
  const { markOrdered } = useStore();
  const [qty, setQty] = useState(String(defaultQty));
  const [supplier, setSupplier] = useState("");
  const [expectedDate, setExpectedDate] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsedQty = Math.max(1, parseInt(qty, 10) || defaultQty);
    markOrdered(
      forecastId,
      parsedQty,
      supplier.trim() || undefined,
      expectedDate || undefined,
    );
    onDismiss();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] p-4"
      aria-label="Confirm reorder"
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

// ─── Custom chart tooltip ─────────────────────────────────────────────────────

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-3 py-2 shadow-[var(--shadow-md)]">
      <p className="mb-1 text-xs font-medium text-[var(--text-muted)]">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-xs" style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

// ─── Data fact row ────────────────────────────────────────────────────────────

function Fact({
  label,
  value,
  className,
}: {
  label: string;
  value: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-[var(--text-muted)]">{label}</span>
      <span className={cn("text-sm font-medium text-[var(--text-primary)]", className)}>
        {value}
      </span>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ForecastDetailPage({
  params,
}: {
  params: { skuId: string };
}) {
  const { forecasts, reorders, updateForecastQty, markOrdered } = useStore();
  const forecast = forecasts.find((f) => f.id === params.skuId);

  const [orderFormOpen, setOrderFormOpen] = useState(false);

  // Velocity chart data (stable across renders — memo not needed for mock)
  const velocityData = forecast
    ? mockVelocityHistory(forecast.skuId, forecast.locationId)
    : [];

  if (!forecast) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <p className="text-4xl" aria-hidden="true">404</p>
        <p className="text-lg font-semibold text-[var(--text-primary)]">
          Forecast not found
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          The SKU or forecast ID &ldquo;{params.skuId}&rdquo; doesn&apos;t exist.
        </p>
        <Link
          href="/forecasts"
          className="mt-2 text-sm text-[var(--text-accent)] hover:underline"
        >
          Back to forecasts
        </Link>
      </div>
    );
  }

  const reorderDays = daysFromNow(forecast.reorderByDate);
  const stockoutDays = daysFromNow(forecast.projectedStockoutDate);
  const reorderByIsPast = reorderDays < 0;

  // Urgency colour for days of cover
  const daysOfCoverColor =
    forecast.daysOfCover <= forecast.leadTimeDays
      ? "text-[var(--text-danger)]"
      : forecast.daysOfCover <= forecast.leadTimeDays * 1.5
      ? "text-[var(--text-warning)]"
      : "text-[var(--text-success)]";

  // Live "new days of cover" derived from suggestedReorderQty
  const newDaysOfCover =
    forecast.velocityPerDay > 0
      ? ((forecast.stockOnHand + forecast.suggestedReorderQty) / forecast.velocityPerDay).toFixed(1)
      : "—";

  // Reorder history for this SKU + location
  const skuReorders = reorders.filter(
    (r) => r.skuId === forecast.skuId && r.locationId === forecast.locationId,
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* ── Breadcrumb ── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
        <Link href="/forecasts" className="hover:text-[var(--text-accent)] hover:underline">
          Forecasts
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[var(--text-secondary)]">{forecast.sku.name}</span>
      </nav>

      {/* ── Header card ── */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] p-5 shadow-[var(--shadow-sm)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold text-[var(--text-primary)]">
              {forecast.sku.name}
            </h1>
            <p className="mt-0.5 text-sm text-[var(--text-muted)]">
              {forecast.sku.category}
              {forecast.sku.hsn && (
                <span> · HSN {forecast.sku.hsn}</span>
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={forecast.status} />
            <ConfidencePill confidence={forecast.confidence} />
          </div>
        </div>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          {forecast.location.name}
        </p>
      </div>

      {/* ── 28-day velocity + stock chart ── */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] p-5 shadow-[var(--shadow-sm)]">
        <h2 className="mb-4 text-sm font-medium text-[var(--text-secondary)]">
          28-day sales &amp; stock trend
        </h2>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={velocityData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradStock" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--text-success)" stopOpacity={0.15} />
                <stop offset="95%" stopColor="var(--text-success)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: "var(--text-muted)" }}
              tickLine={false}
              axisLine={false}
              interval={6}
            />
            <YAxis
              tick={{ fontSize: 10, fill: "var(--text-muted)" }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<ChartTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
              formatter={(value) =>
                value === "sold" ? "Units sold" : "Stock on hand"
              }
            />
            {/* Stock on hand as area */}
            <Area
              type="monotone"
              dataKey="stock"
              name="Stock on hand"
              stroke="var(--text-success)"
              strokeWidth={1.5}
              fill="url(#gradStock)"
              dot={false}
            />
            {/* Units sold as bar — recharts composedChart not needed; use separate BarChart below */}
          </AreaChart>
        </ResponsiveContainer>

        {/* Units sold bar chart */}
        <ResponsiveContainer width="100%" height={80}>
          <BarChart data={velocityData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: "var(--text-muted)" }}
              tickLine={false}
              axisLine={false}
              interval={6}
            />
            <Tooltip content={<ChartTooltip />} />
            <Bar
              dataKey="sold"
              name="Units sold"
              fill="var(--text-accent)"
              radius={[2, 2, 0, 0]}
              maxBarSize={14}
            />
          </BarChart>
        </ResponsiveContainer>
        <p className="mt-1 text-center text-[10px] text-[var(--text-muted)]">
          Area = stock on hand &nbsp;·&nbsp; Bars = units sold/day
        </p>
      </div>

      {/* ── Data facts ── */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] p-5 shadow-[var(--shadow-sm)]">
        <h2 className="mb-4 text-sm font-medium text-[var(--text-secondary)]">
          Key metrics
        </h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
          <Fact
            label="Velocity"
            value={`${forecast.velocityPerDay.toFixed(1)} units/day`}
          />
          <Fact
            label="Days of cover"
            value={`${forecast.daysOfCover.toFixed(0)} days`}
            className={daysOfCoverColor}
          />
          <Fact
            label="Projected stockout"
            value={
              <span
                className={cn(
                  stockoutDays <= 0 && "text-[var(--text-danger)]",
                  stockoutDays > 0 && stockoutDays <= 7 && "text-[var(--text-warning)]",
                )}
              >
                {formatDate(forecast.projectedStockoutDate)}
                {stockoutDays <= 0 && " (now)"}
              </span>
            }
          />
          <Fact
            label="Lead time"
            value={`${forecast.leadTimeDays} days`}
          />
          <Fact
            label="Stock on hand"
            value={`${forecast.stockOnHand} units`}
          />
          <Fact
            label="On order"
            value={`${forecast.onOrder} units`}
          />
          <Fact
            label="Reorder by"
            value={
              <span
                className={cn(
                  reorderByIsPast && "text-[var(--text-danger)]",
                )}
              >
                {formatDate(forecast.reorderByDate)}
                {reorderByIsPast && (
                  <span className="ml-1 text-xs font-normal">
                    ({Math.abs(reorderDays)}d overdue)
                  </span>
                )}
              </span>
            }
          />
        </div>
      </div>

      {/* ── Reasoning text ── */}
      <div
        className="rounded-[var(--radius)] border-l-2 border-[var(--border-accent)] bg-[var(--bg-accent)] px-4 py-3 text-sm text-[var(--text-secondary)]"
        role="note"
        aria-label="Forecast reasoning"
      >
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          Why this recommendation
        </p>
        <p>{forecast.reasoningText}</p>
      </div>

      {/* ── Reorder section ── */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] p-5 shadow-[var(--shadow-sm)]">
        <h2 className="mb-4 text-sm font-medium text-[var(--text-secondary)]">
          Reorder
        </h2>

        <div className="flex flex-wrap items-end gap-4">
          <div className="w-36">
            <label className="mb-1 block text-xs text-[var(--text-muted)]">
              Suggested qty
            </label>
            <input
              type="number"
              min={1}
              value={forecast.suggestedReorderQty}
              onChange={(e) => {
                const n = parseInt(e.target.value, 10);
                if (!isNaN(n) && n > 0) updateForecastQty(forecast.id, n);
              }}
              aria-label="Suggested reorder quantity"
              className="h-9 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-3 text-sm text-[var(--text-primary)] outline-none hover:border-[var(--border-strong)] focus:shadow-[var(--ring)]"
            />
          </div>

          <div className="flex flex-col gap-0.5 pb-0.5">
            <span className="text-xs text-[var(--text-muted)]">New days of cover</span>
            <span className="text-sm font-medium text-[var(--text-success)]">
              {newDaysOfCover} days
            </span>
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={() => setOrderFormOpen((v) => !v)}
            aria-expanded={orderFormOpen}
          >
            {orderFormOpen ? "Cancel" : "Mark as ordered"}
          </Button>
        </div>

        {orderFormOpen && (
          <div className="mt-4">
            <OrderForm
              forecastId={forecast.id}
              defaultQty={forecast.suggestedReorderQty}
              onDismiss={() => setOrderFormOpen(false)}
            />
          </div>
        )}
      </div>

      {/* ── Reorder history for this SKU ── */}
      {skuReorders.length > 0 && (
        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] p-5 shadow-[var(--shadow-sm)]">
          <h2 className="mb-3 text-sm font-medium text-[var(--text-secondary)]">
            Reorder history
          </h2>
          <div className="space-y-2">
            {skuReorders.map((r) => (
              <div
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] px-3 py-2 text-sm"
              >
                <div className="flex flex-wrap gap-3 text-[var(--text-secondary)]">
                  <span>{r.qty} units</span>
                  {r.supplier && <span>via {r.supplier}</span>}
                  <span>
                    Ordered {formatDate(r.createdAt)}
                  </span>
                  {r.expectedDate && (
                    <span>Expected {formatDate(r.expectedDate)}</span>
                  )}
                </div>
                <span
                  className={cn(
                    "text-xs font-medium",
                    r.status === "received" && "text-[var(--text-success)]",
                    r.status === "ordered" && "text-[var(--text-accent)]",
                    r.status === "overdue" && "text-[var(--text-danger)]",
                  )}
                >
                  {r.status === "received"
                    ? `Received ${r.receivedAt ? formatDate(r.receivedAt) : ""}`
                    : r.status === "ordered"
                    ? "Ordered"
                    : "Overdue"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
