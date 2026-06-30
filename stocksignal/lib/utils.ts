import { clsx, type ClassValue } from "clsx";
import type { ForecastStatus, Confidence, PlanTier } from "./types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatINR(paise: number): string {
  const rupees = paise / 100;
  if (rupees >= 10000000) return `₹${(rupees / 10000000).toFixed(1)}Cr`;
  if (rupees >= 100000) return `₹${(rupees / 100000).toFixed(1)}L`;
  if (rupees >= 1000) return `₹${(rupees / 1000).toFixed(1)}K`;
  return `₹${rupees.toFixed(0)}`;
}

export const STATUS_LABEL: Record<ForecastStatus, string> = {
  healthy: "Healthy",
  watch: "Watch",
  at_risk: "At risk",
  critical: "Critical",
  out: "Out of stock",
};

export const STATUS_ROLE: Record<ForecastStatus, string> = {
  healthy: "success",
  watch: "neutral",
  at_risk: "warning",
  critical: "danger",
  out: "danger",
};

export const CONFIDENCE_LABEL: Record<Confidence, string> = {
  high: "High",
  medium: "Medium",
  low: "Low confidence",
};

export const PLAN_LABEL: Record<PlanTier, string> = {
  starter: "Starter",
  growth: "Growth",
  chain: "Chain",
  chain_plus: "Chain+",
};

export function daysFromNow(isoDate: string): number {
  const d = new Date(isoDate);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  return Math.round((d.getTime() - now.getTime()) / 86400000);
}

export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}
