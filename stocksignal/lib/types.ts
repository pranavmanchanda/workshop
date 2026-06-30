// ─── Core domain types for StockSignal ──────────────────────────────────────

export type ForecastStatus = "healthy" | "watch" | "at_risk" | "critical" | "out";
export type Confidence = "high" | "medium" | "low";
export type UserRole = "owner" | "manager" | "viewer";
export type DataSourceType = "gofrugal" | "marg" | "csv";
export type DataSourceStatus = "connected" | "syncing" | "needs_attention";
export type ReorderStatus = "ordered" | "received" | "overdue";
export type PlanTier = "starter" | "growth" | "chain" | "chain_plus";

// ─── Org / Auth ───────────────────────────────────────────────────────────────

export interface Organisation {
  id: string;
  name: string;
  plan: PlanTier;
  trialEndsAt: string | null; // ISO date
  billingStatus: "trial" | "active" | "past_due" | "cancelled";
}

export interface User {
  id: string;
  orgId: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  assignedLocationIds: string[];
  joinedAt: string;
}

// ─── Locations / Stores ───────────────────────────────────────────────────────

export interface Location {
  id: string;
  orgId: string;
  name: string;
  city: string;
  gstin?: string;
  defaultLeadTimeDays: number;
  dataSource?: DataSource;
}

export interface DataSource {
  id: string;
  locationId: string;
  type: DataSourceType;
  status: DataSourceStatus;
  lastSyncAt: string | null;
  issueCount?: number;
}

// ─── Products / SKUs ──────────────────────────────────────────────────────────

export interface Sku {
  id: string;
  orgId: string;
  code: string;
  name: string;
  category: string;
  hsn?: string;
  unit: string;
  caseSize?: number;
  isTracked: boolean;
  isPinned: boolean;
  isActive: boolean;
}

export interface StockLevel {
  skuId: string;
  locationId: string;
  onHandQty: number;
  onOrderQty: number;
  updatedAt: string;
}

// ─── Forecast ─────────────────────────────────────────────────────────────────

export interface Forecast {
  id: string;
  skuId: string;
  locationId: string;
  sku: Sku;
  location: Location;
  velocityPerDay: number;
  daysOfCover: number;
  projectedStockoutDate: string; // ISO
  status: ForecastStatus;
  confidence: Confidence;
  suggestedReorderQty: number;
  reorderByDate: string; // ISO
  stockOnHand: number;
  onOrder: number;
  reasoningText: string;
  computedAt: string;
  leadTimeDays: number;
  sparkData?: number[]; // 7-day velocity history, oldest→newest
}

export type DashboardFilter = "all" | "critical" | "at_risk" | "watch" | "healthy" | "slow" | "ordered";

// ─── Alerts ───────────────────────────────────────────────────────────────────

export interface Alert {
  id: string;
  forecastId: string;
  skuId: string;
  locationId: string;
  type: "at_risk" | "critical" | "out" | "delivery_overdue";
  status: "open" | "acted" | "snoozed" | "cleared";
  createdAt: string;
}

// ─── Reorder ──────────────────────────────────────────────────────────────────

export interface Reorder {
  id: string;
  skuId: string;
  locationId: string;
  sku: Sku;
  location: Location;
  qty: number;
  supplier?: string;
  expectedDate: string;
  status: ReorderStatus;
  createdBy: string;
  createdAt: string;
  receivedAt?: string;
}

// ─── Seasonality ─────────────────────────────────────────────────────────────

export interface SeasonalityRule {
  id: string;
  orgId: string;
  scope: "global" | "category" | "sku";
  targetRef?: string;
  label: string;
  startDate: string;
  endDate: string;
  multiplier: number;
}

// ─── Dashboard / metrics ─────────────────────────────────────────────────────

export interface ChainMetrics {
  stockoutsPrevented: number;
  atRiskCount: number;
  criticalCount: number;
  cashInSlowStock: number; // INR paise
  lastUpdated: string;
}

// ─── Import / data health ─────────────────────────────────────────────────────

export interface ImportIssue {
  row: number;
  field: string;
  reason: string;
}

export interface SyncStatus {
  locationId: string;
  locationName: string;
  sourceType: DataSourceType;
  status: DataSourceStatus;
  lastSyncAt: string | null;
  issueCount: number;
  issues: ImportIssue[];
}

// ─── Plan info ────────────────────────────────────────────────────────────────

export const PLAN_LIMITS: Record<PlanTier, { stores: number; skusPerStore: number; price: number }> = {
  starter:   { stores: 2,  skusPerStore: 20, price: 1499 },
  growth:    { stores: 6,  skusPerStore: 35, price: 3999 },
  chain:     { stores: 20, skusPerStore: 50, price: 9999 },
  chain_plus:{ stores: 50, skusPerStore: 999, price: 18000 },
};
