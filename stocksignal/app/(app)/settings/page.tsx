"use client";

import { useState } from "react";
import { mockSeasonalityRules } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
import type { SeasonalityRule } from "@/lib/types";
import { cn } from "@/lib/utils";

// ─── Shared section card wrapper ──────────────────────────────────────────────

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] shadow-[var(--shadow-sm)]">
      <div className="border-b border-[var(--border)] px-6 py-4">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">{title}</h2>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  );
}

// ─── Section 1 — Lead time & safety stock ────────────────────────────────────

function LeadTimeSection() {
  const [values, setValues] = useState({
    globalLeadTime: 7,
    safetyStock: 5,
    warningWindow: 14,
    targetCover: 30,
  });
  const [saved, setSaved] = useState(false);

  const field = (key: keyof typeof values, label: string) => (
    <Input
      label={label}
      type="number"
      min={0}
      value={values[key]}
      onChange={(e) => {
        setSaved(false);
        setValues((v) => ({ ...v, [key]: Number(e.target.value) }));
      }}
    />
  );

  function handleSave() {
    setSaved(true);
  }

  return (
    <SectionCard title="Lead time & safety stock">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {field("globalLeadTime", "Global lead time (days)")}
        {field("safetyStock", "Safety stock buffer (days)")}
        {field("warningWindow", "Warning window (days)")}
        {field("targetCover", "Target cover period (days)")}
      </div>

      <p className="mt-4 text-xs text-[var(--text-muted)]">
        These are global defaults. You can override per category or SKU from the forecast detail
        page.
      </p>

      <div className="mt-5 flex items-center gap-3">
        <Button variant="primary" size="md" onClick={handleSave}>
          Save changes
        </Button>
        {saved && (
          <span className="text-sm text-[var(--text-success)]">Saved</span>
        )}
      </div>
    </SectionCard>
  );
}

// ─── Section 2 — Seasonality & festival spikes ───────────────────────────────

function SeasonalitySection() {
  const [rules, setRules] = useState<SeasonalityRule[]>(mockSeasonalityRules);
  const [form, setForm] = useState({
    label: "",
    startDate: "",
    endDate: "",
    scope: "global",
    multiplier: 1.5,
  });

  function removeRule(id: string) {
    setRules((r) => r.filter((rule) => rule.id !== id));
  }

  function addRule() {
    if (!form.label || !form.startDate || !form.endDate) return;
    const newRule: SeasonalityRule = {
      id: `sr_${Date.now()}`,
      orgId: "org_1",
      label: form.label,
      startDate: form.startDate,
      endDate: form.endDate,
      scope: form.scope as "global" | "category" | "sku",
      multiplier: form.multiplier,
    };
    setRules((r) => [...r, newRule]);
    setForm({ label: "", startDate: "", endDate: "", scope: "global", multiplier: 1.5 });
  }

  return (
    <SectionCard title="Seasonality & festival spikes">
      {/* Existing rules */}
      {rules.length === 0 ? (
        <p className="text-sm text-[var(--text-muted)]">No spike windows defined yet.</p>
      ) : (
        <div className="divide-y divide-[var(--border)]">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-[var(--text-primary)]">{rule.label}</span>
                  <Badge role="neutral">{rule.scope}</Badge>
                  {rule.targetRef && (
                    <span className="text-xs text-[var(--text-muted)]">{rule.targetRef}</span>
                  )}
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {rule.startDate} — {rule.endDate} ·{" "}
                  <span className="font-medium text-[var(--text-warning)]">
                    {rule.multiplier}× demand
                  </span>
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-[var(--text-danger)] hover:bg-[var(--bg-danger)]"
                onClick={() => removeRule(rule.id)}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Add spike form */}
      <div className="mt-5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] p-4">
        <p className="mb-3 text-sm font-medium text-[var(--text-primary)]">Add spike window</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Input
            label="Label"
            placeholder="e.g. Diwali season"
            value={form.label}
            onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
          />
          <Input
            label="Start date"
            type="date"
            value={form.startDate}
            onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
          />
          <Input
            label="End date"
            type="date"
            value={form.endDate}
            onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
          />
          <Select
            label="Scope"
            value={form.scope}
            options={[
              { value: "global", label: "Global" },
              { value: "category", label: "Category" },
              { value: "sku", label: "SKU" },
            ]}
            onChange={(e) => setForm((f) => ({ ...f, scope: e.target.value }))}
          />
          <Input
            label="Multiplier"
            type="number"
            min={1}
            step={0.1}
            value={form.multiplier}
            onChange={(e) =>
              setForm((f) => ({ ...f, multiplier: Number(e.target.value) }))
            }
          />
        </div>
        <div className="mt-3">
          <Button variant="secondary" size="md" onClick={addRule}>
            Add spike window
          </Button>
        </div>
      </div>
    </SectionCard>
  );
}

// ─── Section 3 — Notifications ───────────────────────────────────────────────

type DigestType =
  | "daily"
  | "critical_immediate_daily_others"
  | "immediate_only";

function NotificationsSection() {
  const [whatsapp, setWhatsapp] = useState("9876543210");
  const [email, setEmail] = useState("rohan@example.com");
  const [digest, setDigest] = useState<DigestType>("critical_immediate_daily_others");
  const [quietHours, setQuietHours] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
  }

  const radioOption = (
    value: DigestType,
    label: string
  ) => (
    <label
      key={value}
      className={cn(
        "flex cursor-pointer items-start gap-2.5 rounded-[var(--radius)] border px-3.5 py-3 text-sm transition-colors",
        digest === value
          ? "border-[var(--border-accent)] bg-[var(--bg-accent)] text-[var(--text-primary)]"
          : "border-[var(--border)] bg-[var(--surface-0)] text-[var(--text-secondary)] hover:bg-[var(--surface-1)]"
      )}
    >
      <input
        type="radio"
        name="digest"
        value={value}
        checked={digest === value}
        onChange={() => {
          setSaved(false);
          setDigest(value);
        }}
        className="mt-0.5 accent-[var(--text-accent)]"
      />
      {label}
    </label>
  );

  return (
    <SectionCard title="Notifications">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="WhatsApp number"
          type="tel"
          value={whatsapp}
          onChange={(e) => {
            setSaved(false);
            setWhatsapp(e.target.value);
          }}
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => {
            setSaved(false);
            setEmail(e.target.value);
          }}
        />
      </div>

      <div className="mt-5">
        <p className="mb-2 text-sm font-medium text-[var(--text-primary)]">Digest type</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {radioOption("daily", "Daily digest (8am)")}
          {radioOption(
            "critical_immediate_daily_others",
            "Immediate for critical, daily digest for others"
          )}
          {radioOption("immediate_only", "Immediate only")}
        </div>
      </div>

      <div className="mt-4">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[var(--text-primary)]">
          <input
            type="checkbox"
            checked={quietHours}
            onChange={(e) => {
              setSaved(false);
              setQuietHours(e.target.checked);
            }}
            className="accent-[var(--text-accent)]"
          />
          Quiet hours: 10pm – 7am (no notifications during this window)
        </label>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <Button variant="primary" size="md" onClick={handleSave}>
          Save changes
        </Button>
        {saved && (
          <span className="text-sm text-[var(--text-success)]">Saved</span>
        )}
      </div>
    </SectionCard>
  );
}

// ─── Section 4 — Forecast tuning (read-only summary) ─────────────────────────

function ForecastTuningSection() {
  const params = [
    {
      label: "Velocity window",
      value: "28 days",
      description:
        "How far back we look when calculating average daily sales. Longer windows smooth out spikes; shorter windows react faster to recent trends.",
    },
    {
      label: "Seasonality smoothing",
      value: "Enabled",
      description:
        "Applies configured spike multipliers to the forecast during festival windows. Disable to use raw velocity only.",
    },
    {
      label: "Confidence threshold",
      value: "10 days minimum history",
      description:
        "SKUs with fewer than 10 days of sales history are marked low confidence. Forecasts are still generated but flagged for review.",
    },
    {
      label: "Reorder lead buffer",
      value: "1 day",
      description:
        "Extra buffer added to the lead time when computing the reorder-by date, to account for order processing delays.",
    },
  ];

  return (
    <SectionCard title="Forecast tuning">
      <div className="mb-4 flex items-start gap-2 rounded-[var(--radius)] border border-[var(--border-accent)] bg-[var(--bg-accent)] px-4 py-3 text-xs text-[var(--text-accent)]">
        <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
        </svg>
        <span>
          These parameters control how StockSignal builds its forecasts. Advanced tuning is available
          on Chain+ plans — contact support to adjust.
        </span>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {params.map((p) => (
          <div key={p.label} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:gap-6">
            <div className="w-full sm:w-48 shrink-0">
              <span className="text-sm font-medium text-[var(--text-primary)]">{p.label}</span>
            </div>
            <div className="flex-1">
              <span className="text-sm font-semibold text-[var(--text-accent)]">{p.value}</span>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{p.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Settings</h1>
      <LeadTimeSection />
      <SeasonalitySection />
      <NotificationsSection />
      <ForecastTuningSection />
    </div>
  );
}
