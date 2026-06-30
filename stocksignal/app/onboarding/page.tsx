"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { mockSkus } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Store {
  name: string;
  city: string;
  gstin: string;
}

// ─── Step progress indicator ──────────────────────────────────────────────────

const STEP_LABELS = [
  "Add stores",
  "Connect data",
  "Confirm SKUs",
  "Lead time",
  "Done",
];

function StepProgress({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {STEP_LABELS.map((label, i) => {
        const step = i + 1;
        const isDone = step < current;
        const isActive = step === current;
        return (
          <div key={step} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold border transition-colors",
                  isDone
                    ? "bg-[var(--text-accent)] border-[var(--text-accent)] text-white"
                    : isActive
                    ? "border-[var(--text-accent)] text-[var(--text-accent)] bg-[var(--bg-accent)]"
                    : "border-[var(--border)] text-[var(--text-muted)] bg-[var(--surface-1)]"
                )}
              >
                {isDone ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  step
                )}
              </div>
              <span
                className={cn(
                  "text-xs hidden sm:block",
                  isActive ? "text-[var(--text-accent)] font-medium" : "text-[var(--text-muted)]"
                )}
              >
                {label}
              </span>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div
                className={cn(
                  "mb-5 h-px w-8 sm:w-12 transition-colors",
                  isDone ? "bg-[var(--text-accent)]" : "bg-[var(--border)]"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Step 1: Add stores ────────────────────────────────────────────────────────

function Step1({
  stores,
  onAddStore,
  onContinue,
}: {
  stores: Store[];
  onAddStore: (s: Store) => void;
  onContinue: () => void;
}) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [gstin, setGstin] = useState("");

  function handleAdd() {
    if (!name.trim() || !city.trim()) return;
    onAddStore({ name: name.trim(), city: city.trim(), gstin: gstin.trim() });
    setName("");
    setCity("");
    setGstin("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Add your stores</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Add each store or branch you want to track. You can add more later.
        </p>
      </div>

      <div className="space-y-3">
        <Input
          label="Store name"
          placeholder="e.g. Kothrud Branch"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <Input
          label="City"
          placeholder="e.g. Pune"
          value={city}
          onChange={e => setCity(e.target.value)}
        />
        <Input
          label="GSTIN (optional)"
          placeholder="27AABCS1429B1Z0"
          value={gstin}
          onChange={e => setGstin(e.target.value)}
        />
        <Button
          variant="secondary"
          size="sm"
          type="button"
          onClick={handleAdd}
          disabled={!name.trim() || !city.trim()}
        >
          + Add another store
        </Button>
      </div>

      {stores.length > 0 && (
        <ul className="space-y-2">
          {stores.map((s, i) => (
            <li
              key={i}
              className="flex items-center justify-between rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] px-3 py-2"
            >
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">{s.name}</p>
                <p className="text-xs text-[var(--text-muted)]">
                  {s.city}{s.gstin ? ` · ${s.gstin}` : ""}
                </p>
              </div>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[var(--text-success)]">
                <path d="M13 4L6.5 11L3 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </li>
          ))}
        </ul>
      )}

      <Button
        variant="primary"
        size="md"
        disabled={stores.length === 0}
        onClick={onContinue}
        className="w-full"
      >
        Continue
      </Button>
    </div>
  );
}

// ─── Step 2: Connect data ─────────────────────────────────────────────────────

const CSV_FIELDS = [
  { field: "Date", key: "date" },
  { field: "SKU code", key: "sku_code" },
  { field: "Product name", key: "product_name" },
  { field: "Qty sold", key: "qty_sold" },
  { field: "Store", key: "store" },
  { field: "Stock on hand", key: "stock_on_hand" },
];

function Step2({ onContinue }: { onContinue: () => void }) {
  const [source, setSource] = useState<"gofrugal" | "marg" | "csv" | null>(null);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [mapping, setMapping] = useState<Record<string, string>>({});

  const canContinue = source !== null && (source !== "csv" || csvFile !== null);

  function handleFile(file: File) {
    setCsvFile(file);
    setSource("csv");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Connect your data</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Choose how you&apos;ll bring your sales data into StockSignal.
        </p>
      </div>

      {/* ERP cards */}
      <div className="grid grid-cols-2 gap-3">
        {(["gofrugal", "marg"] as const).map(s => (
          <button
            key={s}
            type="button"
            onClick={() => setSource(s)}
            className={cn(
              "flex flex-col items-start gap-3 rounded-[var(--radius)] border p-4 text-left transition-colors focus-visible:outline-none",
              source === s
                ? "border-[var(--text-accent)] bg-[var(--bg-accent)]"
                : "border-[var(--border)] bg-[var(--surface-1)] hover:bg-[var(--surface-2)]"
            )}
          >
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded text-xs font-bold text-white",
                s === "gofrugal" ? "bg-[var(--text-accent)]" : "bg-[var(--text-success)]"
              )}
            >
              {s === "gofrugal" ? "GoF" : "Marg"}
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {s === "gofrugal" ? "Connect GoFrugal" : "Connect Marg ERP"}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Pull 90 days of sales automatically
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* CSV upload */}
      <div>
        <p className="mb-2 text-sm text-[var(--text-muted)]">Or upload a CSV file</p>
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => {
            e.preventDefault();
            setDragging(false);
            const file = e.dataTransfer.files[0];
            if (file) handleFile(file);
          }}
          onClick={() => fileRef.current?.click()}
          className={cn(
            "cursor-pointer rounded-[var(--radius)] border-2 border-dashed px-4 py-8 text-center transition-colors",
            dragging
              ? "border-[var(--text-accent)] bg-[var(--bg-accent)]"
              : source === "csv"
              ? "border-[var(--text-accent)] bg-[var(--bg-accent)]"
              : "border-[var(--border)] bg-[var(--surface-1)] hover:bg-[var(--surface-2)]"
          )}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".csv"
            className="sr-only"
            onChange={e => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mx-auto mb-2 text-[var(--text-muted)]">
            <path d="M12 16V8M12 8l-3 3M12 8l3 3M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {csvFile ? (
            <p className="text-sm font-medium text-[var(--text-accent)]">{csvFile.name}</p>
          ) : (
            <p className="text-sm text-[var(--text-muted)]">Drag &amp; drop or click to upload</p>
          )}
        </div>
      </div>

      {/* Column mapping */}
      {source === "csv" && csvFile && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-[var(--text-primary)]">Map columns</p>
          <div className="overflow-x-auto rounded-[var(--radius)] border border-[var(--border)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-1)]">
                  <th className="px-3 py-2 text-left font-medium text-[var(--text-muted)]">Our field</th>
                  <th className="px-3 py-2 text-left font-medium text-[var(--text-muted)]">Your column</th>
                </tr>
              </thead>
              <tbody>
                {CSV_FIELDS.map(({ field, key }) => (
                  <tr key={key} className="border-b border-[var(--border)] last:border-0">
                    <td className="px-3 py-2 text-[var(--text-secondary)]">{field}</td>
                    <td className="px-3 py-2">
                      <Select
                        options={[
                          { value: field.toLowerCase().replace(/\s/g, "_"), label: field },
                          { value: "col_a", label: "Column A" },
                          { value: "col_b", label: "Column B" },
                        ]}
                        placeholder="Select column…"
                        value={mapping[key] ?? ""}
                        onChange={e => setMapping(m => ({ ...m, [key]: e.target.value }))}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Button
        variant="primary"
        size="md"
        disabled={!canContinue}
        onClick={onContinue}
        className="w-full"
      >
        Continue
      </Button>
    </div>
  );
}

// ─── Step 3: Confirm top SKUs ─────────────────────────────────────────────────

const TOP_SKUS = mockSkus.slice(0, 5);
const PLAN_SKU_LIMIT = 20;

function Step3({ onContinue }: { onContinue: () => void }) {
  const [checked, setChecked] = useState<Set<string>>(new Set(TOP_SKUS.map(s => s.id)));

  function toggle(id: string) {
    setChecked(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Confirm top SKUs</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          We selected your top 20 best-sellers by revenue. Adjust as needed.
        </p>
      </div>

      <div className="flex items-center justify-between rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] px-4 py-2">
        <p className="text-sm text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">{checked.size} of {PLAN_SKU_LIMIT}</span> selected
          <span className="text-[var(--text-muted)]"> (plan limit)</span>
        </p>
      </div>

      <ul className="space-y-2">
        {TOP_SKUS.map(sku => (
          <li key={sku.id}>
            <label className="flex cursor-pointer items-center gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] px-3 py-2.5 hover:bg-[var(--surface-2)] transition-colors">
              <input
                type="checkbox"
                checked={checked.has(sku.id)}
                onChange={() => toggle(sku.id)}
                className="accent-[var(--text-accent)]"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[var(--text-primary)] truncate">{sku.name}</p>
                <p className="text-xs text-[var(--text-muted)]">{sku.code} · {sku.category}</p>
              </div>
            </label>
          </li>
        ))}
      </ul>

      <Button
        variant="primary"
        size="md"
        onClick={onContinue}
        className="w-full"
      >
        Continue
      </Button>
    </div>
  );
}

// ─── Step 4: Set lead time ────────────────────────────────────────────────────

function Step4({ onContinue }: { onContinue: () => void }) {
  const [leadTime, setLeadTime] = useState(7);
  const [safetyStock, setSafetyStock] = useState(5);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Set lead time</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Help us calculate the right reorder point for each product.
        </p>
      </div>

      <div className="space-y-4">
        <Input
          label="Global lead time (days)"
          type="number"
          min={1}
          max={90}
          value={leadTime}
          onChange={e => setLeadTime(Number(e.target.value))}
          helpText="How many days does your distributor usually take?"
        />
        <Input
          label="Safety stock buffer (days)"
          type="number"
          min={0}
          max={30}
          value={safetyStock}
          onChange={e => setSafetyStock(Number(e.target.value))}
          helpText="Extra buffer days to keep in stock as a safety margin."
        />
      </div>

      <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] px-4 py-3">
        <p className="text-sm text-[var(--text-secondary)]">
          We&apos;ll warn you{" "}
          <span className="font-semibold text-[var(--text-primary)]">
            {leadTime + safetyStock} days
          </span>{" "}
          before a product runs out, factoring in your lead time.
        </p>
      </div>

      <Button
        variant="primary"
        size="md"
        onClick={onContinue}
        className="w-full"
      >
        Finish setup
      </Button>
    </div>
  );
}

// ─── Step 5: Done ─────────────────────────────────────────────────────────────

const MOCK_STATS = [
  { label: "Stores connected", value: "6" },
  { label: "SKUs tracked", value: "120" },
  { label: "Products at risk right now", value: "3" },
];

function Step5() {
  return (
    <div className="space-y-6 text-center">
      {/* Success icon */}
      <div className="flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-success)] border border-[var(--border-success)]">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-[var(--text-success)]">
            <path d="M5 14L10.5 20L23 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Your forecasts are ready</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          We&apos;ve analysed your sales data. Here&apos;s what we found:
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {MOCK_STATS.map(stat => (
          <div
            key={stat.label}
            className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] px-3 py-4"
          >
            <p className="text-2xl font-bold text-[var(--text-accent)]">{stat.value}</p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* CTA buttons */}
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
        <Button variant="primary" size="md">
          <Link href="/forecasts" className="flex items-center gap-1">
            View forecasts
          </Link>
        </Button>
        <Button variant="secondary" size="md">
          <Link href="/dashboard" className="flex items-center gap-1">
            Go to dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}

// ─── Root onboarding page ─────────────────────────────────────────────────────

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [stores, setStores] = useState<Store[]>([]);

  function addStore(s: Store) {
    setStores(prev => [...prev, s]);
  }

  function next() {
    setStep(s => Math.min(s + 1, 5));
  }

  return (
    <div
      className="min-h-screen flex items-start justify-center px-4 py-12"
      style={{ background: "var(--surface-1)" }}
    >
      <div
        className="w-full max-w-xl rounded-[var(--radius)] border border-[var(--border)] p-8 shadow-sm"
        style={{ background: "var(--surface-0)" }}
      >
        {/* Logo / brand */}
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="text-base font-bold text-[var(--text-accent)]">StockSignal</span>
        </div>

        {/* Progress */}
        <StepProgress current={step} />

        {/* Step content */}
        {step === 1 && (
          <Step1 stores={stores} onAddStore={addStore} onContinue={next} />
        )}
        {step === 2 && <Step2 onContinue={next} />}
        {step === 3 && <Step3 onContinue={next} />}
        {step === 4 && <Step4 onContinue={next} />}
        {step === 5 && <Step5 />}
      </div>
    </div>
  );
}
