import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { mockOrg, mockLocations } from "@/lib/mock-data";
import { PLAN_LIMITS } from "@/lib/types";
import type { PlanTier } from "@/lib/types";
import { PLAN_LABEL } from "@/lib/utils";

// ─── Mock invoice data ────────────────────────────────────────────────────────

const mockInvoices = [
  { id: "inv_3", date: "01 Jun 2025", amount: "₹3,999", status: "Paid" },
  { id: "inv_2", date: "01 May 2025", amount: "₹3,999", status: "Paid" },
  { id: "inv_1", date: "01 Apr 2025", amount: "₹3,999", status: "Paid" },
];

// ─── Plan comparison data ─────────────────────────────────────────────────────

const PLAN_ORDER: PlanTier[] = ["starter", "growth", "chain", "chain_plus"];

const PLAN_CHANNELS: Record<PlanTier, string> = {
  starter: "CSV",
  growth: "CSV, GoFrugal, Marg",
  chain: "CSV, GoFrugal, Marg",
  chain_plus: "All + API",
};

function formatPrice(paise: number): string {
  return `₹${paise.toLocaleString("en-IN")}/mo`;
}

// ─── Download icon ────────────────────────────────────────────────────────────

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 1v8M4 6l3 3 3-3M2 11h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function BillingPage() {
  const currentPlan = mockOrg.plan;
  const limits = PLAN_LIMITS[currentPlan];
  const storesUsed = mockLocations.length;
  const currentPlanIndex = PLAN_ORDER.indexOf(currentPlan);

  return (
    <div className="space-y-8 p-6 max-w-3xl">
      {/* Page heading */}
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Billing</h1>

      {/* Current plan card */}
      <div className="rounded-[var(--radius)] border border-[var(--border-accent)] bg-[var(--bg-accent)] p-6 space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-[var(--text-primary)]">
                {PLAN_LABEL[currentPlan]} plan
              </span>
              <Badge role="accent">Active</Badge>
            </div>
            <p className="mt-0.5 text-2xl font-bold text-[var(--text-accent)]">
              {formatPrice(limits.price)}
            </p>
            <p className="text-sm text-[var(--text-secondary)]">Billed monthly · Active since 01 Apr 2025</p>
          </div>
        </div>

        {/* Usage */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] p-3">
            <p className="text-xs text-[var(--text-muted)]">Stores</p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
              {storesUsed} of {limits.stores} used
            </p>
          </div>
          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] p-3">
            <p className="text-xs text-[var(--text-muted)]">SKUs per store</p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
              {limits.skusPerStore} tracked
            </p>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="md">Upgrade to Chain</Button>
          <Button variant="secondary" size="md">View invoices</Button>
        </div>
      </div>

      {/* Plan comparison table */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">All plans</h2>
        <div className="overflow-x-auto rounded-[var(--radius)] border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-1)]">
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Plan</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Price</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Stores</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">SKUs / store</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Channels</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]"></th>
              </tr>
            </thead>
            <tbody>
              {PLAN_ORDER.map((tier, i) => {
                const l = PLAN_LIMITS[tier];
                const isCurrent = tier === currentPlan;
                const tierIndex = i;
                const isUpgrade = tierIndex > currentPlanIndex;
                const isDowngrade = tierIndex < currentPlanIndex;

                return (
                  <tr
                    key={tier}
                    className={[
                      "border-b border-[var(--border)] last:border-0",
                      isCurrent
                        ? "bg-[var(--bg-accent)]"
                        : i % 2 === 0
                        ? "bg-[var(--surface-0)]"
                        : "bg-[var(--surface-1)]",
                    ].join(" ")}
                  >
                    <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                      <div className="flex items-center gap-2">
                        {PLAN_LABEL[tier]}
                        {isCurrent && <Badge role="accent">Current</Badge>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      {formatPrice(l.price)}
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      {l.stores === 50 ? "Up to 50" : `Up to ${l.stores}`}
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      {l.skusPerStore === 999 ? "Unlimited" : l.skusPerStore}
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      {PLAN_CHANNELS[tier]}
                    </td>
                    <td className="px-4 py-3">
                      {isCurrent ? (
                        <span className="text-xs text-[var(--text-muted)]">Current plan</span>
                      ) : isUpgrade ? (
                        <Button variant="primary" size="sm">Upgrade</Button>
                      ) : isDowngrade ? (
                        <Button variant="ghost" size="sm">Downgrade</Button>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* GST invoices */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">Invoices</h2>
        <div className="overflow-x-auto rounded-[var(--radius)] border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-1)]">
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Date</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Amount</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Status</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]"></th>
              </tr>
            </thead>
            <tbody>
              {mockInvoices.map((inv, i) => (
                <tr
                  key={inv.id}
                  className={[
                    "border-b border-[var(--border)] last:border-0",
                    i % 2 === 0 ? "bg-[var(--surface-0)]" : "bg-[var(--surface-1)]",
                  ].join(" ")}
                >
                  <td className="px-4 py-3 text-[var(--text-secondary)]">{inv.date}</td>
                  <td className="px-4 py-3 font-medium text-[var(--text-primary)]">{inv.amount}</td>
                  <td className="px-4 py-3">
                    <Badge role="success">{inv.status}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" size="sm">
                      <DownloadIcon />
                      Download PDF
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* GST note */}
      <p className="text-xs text-[var(--text-muted)]">
        All invoices include GST at 18%. Your GST invoice number and our GSTIN are printed on each invoice.
      </p>
    </div>
  );
}
