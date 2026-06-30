import type {
  Organisation, User, Location, Sku, Forecast, Reorder,
  ChainMetrics, SyncStatus, SeasonalityRule,
} from "./types";
import { addDays, format, subDays } from "date-fns";

const today = new Date();
const iso = (d: Date) => format(d, "yyyy-MM-dd");

// ─── Organisation ──────────────────────────────────────────────────────────────
export const mockOrg: Organisation = {
  id: "org_1",
  name: "Rohan Supermarkets",
  plan: "growth",
  trialEndsAt: null,
  billingStatus: "active",
};

// ─── Users ────────────────────────────────────────────────────────────────────
export const mockUsers: User[] = [
  { id: "u1", orgId: "org_1", name: "Rohan Sharma", email: "rohan@example.com", phone: "9876543210", role: "owner", assignedLocationIds: [], joinedAt: iso(subDays(today, 45)) },
  { id: "u2", orgId: "org_1", name: "Sneha Kulkarni", email: "sneha@example.com", phone: "9845001234", role: "manager", assignedLocationIds: ["loc_2", "loc_3"], joinedAt: iso(subDays(today, 30)) },
  { id: "u3", orgId: "org_1", name: "Arjun Mehta", email: "arjun@example.com", role: "viewer", assignedLocationIds: [], joinedAt: iso(subDays(today, 20)) },
];

// ─── Locations ────────────────────────────────────────────────────────────────
export const mockLocations: Location[] = [
  { id: "loc_1", orgId: "org_1", name: "Kothrud Branch", city: "Pune", gstin: "27AABCS1429B1Z0", defaultLeadTimeDays: 7, dataSource: { id: "ds_1", locationId: "loc_1", type: "gofrugal", status: "connected", lastSyncAt: iso(today), issueCount: 0 } },
  { id: "loc_2", orgId: "org_1", name: "Baner Branch", city: "Pune", defaultLeadTimeDays: 5, dataSource: { id: "ds_2", locationId: "loc_2", type: "gofrugal", status: "needs_attention", lastSyncAt: iso(subDays(today, 2)), issueCount: 3 } },
  { id: "loc_3", orgId: "org_1", name: "Wakad Branch", city: "Pune", defaultLeadTimeDays: 7, dataSource: { id: "ds_3", locationId: "loc_3", type: "marg", status: "connected", lastSyncAt: iso(today), issueCount: 0 } },
  { id: "loc_4", orgId: "org_1", name: "Hinjewadi Branch", city: "Pune", defaultLeadTimeDays: 10, dataSource: { id: "ds_4", locationId: "loc_4", type: "csv", status: "connected", lastSyncAt: iso(subDays(today, 1)), issueCount: 0 } },
  { id: "loc_5", orgId: "org_1", name: "Viman Nagar Branch", city: "Pune", defaultLeadTimeDays: 7, dataSource: { id: "ds_5", locationId: "loc_5", type: "gofrugal", status: "connected", lastSyncAt: iso(today), issueCount: 0 } },
  { id: "loc_6", orgId: "org_1", name: "Aundh Branch", city: "Pune", defaultLeadTimeDays: 7, dataSource: { id: "ds_6", locationId: "loc_6", type: "gofrugal", status: "connected", lastSyncAt: iso(today), issueCount: 0 } },
];

// ─── SKUs ─────────────────────────────────────────────────────────────────────
export const mockSkus: Sku[] = [
  { id: "sku_1", orgId: "org_1", code: "AMB500", name: "Amul Butter 500g", category: "Dairy", hsn: "0405", unit: "pcs", caseSize: 24, isTracked: true, isPinned: false, isActive: true },
  { id: "sku_2", orgId: "org_1", code: "TS1KG", name: "Tata Salt 1kg", category: "Staples", hsn: "2501", unit: "pcs", caseSize: 50, isTracked: true, isPinned: true, isActive: true },
  { id: "sku_3", orgId: "org_1", code: "MAG12", name: "Maggi Noodles 12-pack", category: "Instant Food", hsn: "1902", unit: "pcs", caseSize: 12, isTracked: true, isPinned: false, isActive: true },
  { id: "sku_4", orgId: "org_1", code: "FOT1L", name: "Fortune Sunflower Oil 1L", category: "Oils & Fats", hsn: "1512", unit: "pcs", caseSize: 12, isTracked: true, isPinned: false, isActive: true },
  { id: "sku_5", orgId: "org_1", code: "AMP200", name: "Amul Processed Cheese 200g", category: "Dairy", hsn: "0406", unit: "pcs", caseSize: 20, isTracked: true, isPinned: false, isActive: true },
  { id: "sku_6", orgId: "org_1", code: "BRI400", name: "Britannia Good Day 400g", category: "Biscuits", hsn: "1905", unit: "pcs", caseSize: 30, isTracked: true, isPinned: false, isActive: true },
  { id: "sku_7", orgId: "org_1", code: "ASH500", name: "Ashirvaad Atta 5kg", category: "Staples", hsn: "1101", unit: "pcs", caseSize: 6, isTracked: true, isPinned: false, isActive: true },
  { id: "sku_8", orgId: "org_1", code: "SUR1L", name: "Surf Excel Liquid 1L", category: "Household", hsn: "3402", unit: "pcs", caseSize: 12, isTracked: true, isPinned: false, isActive: true },
  { id: "sku_9", orgId: "org_1", code: "LUX3P", name: "Lux Soap 3-pack", category: "Personal Care", hsn: "3401", unit: "pcs", caseSize: 24, isTracked: true, isPinned: false, isActive: true },
  { id: "sku_10", orgId: "org_1", code: "DAB200", name: "Dabur Honey 250g", category: "Health Foods", hsn: "0409", unit: "pcs", caseSize: 24, isTracked: true, isPinned: false, isActive: true },
  { id: "sku_11", orgId: "org_1", code: "KIT800", name: "KitKat 800g Party Pack", category: "Confectionery", hsn: "1806", unit: "pcs", caseSize: 12, isTracked: false, isPinned: false, isActive: true },
  { id: "sku_12", orgId: "org_1", code: "COL200", name: "Colgate Maxfresh 200g", category: "Personal Care", hsn: "3306", unit: "pcs", caseSize: 36, isTracked: true, isPinned: false, isActive: true },
];

// ─── Forecasts ────────────────────────────────────────────────────────────────
const makeReasoning = (velocity: number, days: number, leadTime: number, status: string) =>
  `Selling ${velocity.toFixed(1)} units/day over last 28 days. ${days.toFixed(0)} days of cover. Lead time ${leadTime} days. ${status === "critical" ? "Will run out before next order lands." : status === "at_risk" ? "Approaching reorder threshold." : "Sufficient cover."}`;

export const mockForecasts: Forecast[] = [
  // ─ Kothrud (loc_1) ─
  { id: "fc_1",  skuId: "sku_1",  locationId: "loc_1", sku: mockSkus[0]!,  location: mockLocations[0]!, velocityPerDay: 15.2, daysOfCover: 6.3,   projectedStockoutDate: iso(addDays(today, 6)),  status: "critical", confidence: "high",   suggestedReorderQty: 480, reorderByDate: iso(today),               stockOnHand: 96,  onOrder: 0, reasoningText: makeReasoning(15.2, 6.3, 7, "critical"),  computedAt: iso(today), leadTimeDays: 7,  sparkData: [18,15,17,14,16,15,12] },
  { id: "fc_2",  skuId: "sku_2",  locationId: "loc_1", sku: mockSkus[1]!,  location: mockLocations[0]!, velocityPerDay: 8.4,  daysOfCover: 11.9,  projectedStockoutDate: iso(addDays(today, 12)), status: "at_risk",  confidence: "high",   suggestedReorderQty: 300, reorderByDate: iso(addDays(today, 5)),   stockOnHand: 100, onOrder: 0, reasoningText: makeReasoning(8.4, 11.9, 7, "at_risk"),   computedAt: iso(today), leadTimeDays: 7,  sparkData: [9,8,9,8,9,8,9]   },
  { id: "fc_3",  skuId: "sku_3",  locationId: "loc_1", sku: mockSkus[2]!,  location: mockLocations[0]!, velocityPerDay: 5.1,  daysOfCover: 18.6,  projectedStockoutDate: iso(addDays(today, 19)), status: "watch",    confidence: "high",   suggestedReorderQty: 120, reorderByDate: iso(addDays(today, 12)),  stockOnHand: 95,  onOrder: 0, reasoningText: makeReasoning(5.1, 18.6, 7, "watch"),    computedAt: iso(today), leadTimeDays: 7,  sparkData: [5,6,5,6,7,5,5]   },
  { id: "fc_4",  skuId: "sku_4",  locationId: "loc_1", sku: mockSkus[3]!,  location: mockLocations[0]!, velocityPerDay: 3.8,  daysOfCover: 31.6,  projectedStockoutDate: iso(addDays(today, 32)), status: "healthy",  confidence: "high",   suggestedReorderQty: 0,   reorderByDate: iso(addDays(today, 25)),  stockOnHand: 120, onOrder: 0, reasoningText: makeReasoning(3.8, 31.6, 7, "healthy"),  computedAt: iso(today), leadTimeDays: 7,  sparkData: [4,4,3,4,5,4,4]   },
  { id: "fc_5",  skuId: "sku_7",  locationId: "loc_1", sku: mockSkus[6]!,  location: mockLocations[0]!, velocityPerDay: 2.1,  daysOfCover: 0,     projectedStockoutDate: iso(subDays(today, 1)), status: "out",      confidence: "high",   suggestedReorderQty: 72,  reorderByDate: iso(today),               stockOnHand: 0,   onOrder: 0, reasoningText: "Stock is at zero. Reorder immediately.",                                   computedAt: iso(today), leadTimeDays: 7,  sparkData: [3,2,2,1,0,0,0]   },

  // ─ Baner (loc_2) ─
  { id: "fc_6",  skuId: "sku_1",  locationId: "loc_2", sku: mockSkus[0]!,  location: mockLocations[1]!, velocityPerDay: 12.0, daysOfCover: 24.0,  projectedStockoutDate: iso(addDays(today, 24)), status: "watch",    confidence: "medium", suggestedReorderQty: 240, reorderByDate: iso(addDays(today, 17)),  stockOnHand: 288, onOrder: 0, reasoningText: makeReasoning(12.0, 24.0, 5, "watch"),   computedAt: iso(today), leadTimeDays: 5,  sparkData: [14,12,13,12,14,11,12] },
  { id: "fc_7",  skuId: "sku_5",  locationId: "loc_2", sku: mockSkus[4]!,  location: mockLocations[1]!, velocityPerDay: 6.3,  daysOfCover: 9.0,   projectedStockoutDate: iso(addDays(today, 9)),  status: "at_risk",  confidence: "high",   suggestedReorderQty: 200, reorderByDate: iso(addDays(today, 4)),   stockOnHand: 57,  onOrder: 0, reasoningText: makeReasoning(6.3, 9.0, 5, "at_risk"),   computedAt: iso(today), leadTimeDays: 5,  sparkData: [7,6,7,6,8,7,6]   },
  { id: "fc_8",  skuId: "sku_6",  locationId: "loc_2", sku: mockSkus[5]!,  location: mockLocations[1]!, velocityPerDay: 4.5,  daysOfCover: 40.0,  projectedStockoutDate: iso(addDays(today, 40)), status: "healthy",  confidence: "high",   suggestedReorderQty: 0,   reorderByDate: iso(addDays(today, 33)),  stockOnHand: 180, onOrder: 0, reasoningText: makeReasoning(4.5, 40.0, 5, "healthy"),  computedAt: iso(today), leadTimeDays: 5,  sparkData: [5,4,5,4,5,4,4]   },
  { id: "fc_9",  skuId: "sku_8",  locationId: "loc_2", sku: mockSkus[7]!,  location: mockLocations[1]!, velocityPerDay: 2.0,  daysOfCover: 8.0,   projectedStockoutDate: iso(addDays(today, 8)),  status: "at_risk",  confidence: "low",    suggestedReorderQty: 84,  reorderByDate: iso(addDays(today, 3)),   stockOnHand: 16,  onOrder: 0, reasoningText: "Limited history (9 days). Treat as estimate. Lead time 5 days.",       computedAt: iso(today), leadTimeDays: 5,  sparkData: [2,3,2,2,1,2,2]   },

  // ─ Wakad (loc_3) ─
  { id: "fc_10", skuId: "sku_2",  locationId: "loc_3", sku: mockSkus[1]!,  location: mockLocations[2]!, velocityPerDay: 9.2,  daysOfCover: 29.0,  projectedStockoutDate: iso(addDays(today, 29)), status: "healthy",  confidence: "high",   suggestedReorderQty: 0,   reorderByDate: iso(addDays(today, 22)),  stockOnHand: 267, onOrder: 0, reasoningText: makeReasoning(9.2, 29.0, 7, "healthy"),  computedAt: iso(today), leadTimeDays: 7,  sparkData: [10,9,10,9,8,9,9]  },
  { id: "fc_11", skuId: "sku_9",  locationId: "loc_3", sku: mockSkus[8]!,  location: mockLocations[2]!, velocityPerDay: 7.6,  daysOfCover: 14.5,  projectedStockoutDate: iso(addDays(today, 15)), status: "at_risk",  confidence: "high",   suggestedReorderQty: 192, reorderByDate: iso(addDays(today, 8)),   stockOnHand: 110, onOrder: 0, reasoningText: makeReasoning(7.6, 14.5, 7, "at_risk"),  computedAt: iso(today), leadTimeDays: 7,  sparkData: [8,7,8,7,8,7,8]   },
  { id: "fc_12", skuId: "sku_10", locationId: "loc_3", sku: mockSkus[9]!,  location: mockLocations[2]!, velocityPerDay: 1.2,  daysOfCover: 16.7,  projectedStockoutDate: iso(addDays(today, 17)), status: "watch",    confidence: "medium", suggestedReorderQty: 48,  reorderByDate: iso(addDays(today, 10)),  stockOnHand: 20,  onOrder: 0, reasoningText: makeReasoning(1.2, 16.7, 7, "watch"),    computedAt: iso(today), leadTimeDays: 7,  sparkData: [1,2,1,1,1,1,1]   },

  // ─ Hinjewadi (loc_4) ─
  { id: "fc_13", skuId: "sku_3",  locationId: "loc_4", sku: mockSkus[2]!,  location: mockLocations[3]!, velocityPerDay: 4.2,  daysOfCover: 7.1,   projectedStockoutDate: iso(addDays(today, 7)),  status: "critical", confidence: "high",   suggestedReorderQty: 144, reorderByDate: iso(addDays(today, 1)),   stockOnHand: 30,  onOrder: 0, reasoningText: makeReasoning(4.2, 7.1, 10, "critical"),  computedAt: iso(today), leadTimeDays: 10, sparkData: [5,4,4,3,3,4,4]   },
  { id: "fc_14", skuId: "sku_12", locationId: "loc_4", sku: mockSkus[11]!, location: mockLocations[3]!, velocityPerDay: 3.5,  daysOfCover: 22.9,  projectedStockoutDate: iso(addDays(today, 23)), status: "watch",    confidence: "high",   suggestedReorderQty: 108, reorderByDate: iso(addDays(today, 13)),  stockOnHand: 80,  onOrder: 0, reasoningText: makeReasoning(3.5, 22.9, 10, "watch"),   computedAt: iso(today), leadTimeDays: 10, sparkData: [4,3,4,4,3,3,4]   },

  // ─ Slow movers (cash locked up) ─
  { id: "fc_15", skuId: "sku_10", locationId: "loc_5", sku: mockSkus[9]!,  location: mockLocations[4]!, velocityPerDay: 0.8,  daysOfCover: 188,   projectedStockoutDate: iso(addDays(today, 188)), status: "healthy",  confidence: "high",   suggestedReorderQty: 0,   reorderByDate: iso(addDays(today, 181)), stockOnHand: 150, onOrder: 0, reasoningText: "Very low velocity (0.8 units/day). 188 days of cover. Consider markdowns or return to supplier.", computedAt: iso(today), leadTimeDays: 7,  sparkData: [1,0,1,1,0,1,0]   },
  { id: "fc_16", skuId: "sku_11", locationId: "loc_6", sku: mockSkus[10]!, location: mockLocations[5]!, velocityPerDay: 1.1,  daysOfCover: 327,   projectedStockoutDate: iso(addDays(today, 327)), status: "healthy",  confidence: "medium", suggestedReorderQty: 0,   reorderByDate: iso(addDays(today, 320)), stockOnHand: 360, onOrder: 0, reasoningText: "Very low velocity (1.1 units/day). 327 days of cover. Overstock from Diwali bulk buy.", computedAt: iso(today), leadTimeDays: 5,  sparkData: [1,1,2,1,1,0,1]   },
];

// ─── Pending reorders ─────────────────────────────────────────────────────────
export const mockReorders: Reorder[] = [
  { id: "ro_1", skuId: "sku_1", locationId: "loc_1", sku: mockSkus[0]!, location: mockLocations[0]!, qty: 480, supplier: "Amul Distributor Pune", expectedDate: iso(addDays(today, 7)), status: "ordered", createdBy: "u2", createdAt: iso(subDays(today, 1)) },
  { id: "ro_2", skuId: "sku_6", locationId: "loc_3", sku: mockSkus[5]!, location: mockLocations[2]!, qty: 120, expectedDate: iso(addDays(today, 3)), status: "ordered", createdBy: "u2", createdAt: iso(subDays(today, 4)) },
  { id: "ro_3", skuId: "sku_4", locationId: "loc_1", sku: mockSkus[3]!, location: mockLocations[0]!, qty: 120, supplier: "Fortune Distributor", expectedDate: iso(subDays(today, 1)), status: "overdue", createdBy: "u1", createdAt: iso(subDays(today, 8)) },
];

// ─── Chain metrics ────────────────────────────────────────────────────────────
export const mockChainMetrics: ChainMetrics = {
  stockoutsPrevented: 18,
  atRiskCount: mockForecasts.filter(f => f.status === "at_risk").length,
  criticalCount: mockForecasts.filter(f => f.status === "critical" || f.status === "out").length,
  cashInSlowStock: 28400000, // ₹2,84,000 in paise
  lastUpdated: iso(today),
};

// ─── Sync / data health ───────────────────────────────────────────────────────
export const mockSyncStatuses: SyncStatus[] = mockLocations.map(loc => ({
  locationId: loc.id,
  locationName: loc.name,
  sourceType: loc.dataSource?.type ?? "csv",
  status: loc.dataSource?.status ?? "needs_attention",
  lastSyncAt: loc.dataSource?.lastSyncAt ?? null,
  issueCount: loc.dataSource?.issueCount ?? 0,
  issues: loc.id === "loc_2"
    ? [
        { row: 12, field: "sku_code", reason: "SKU code missing — row skipped" },
        { row: 47, field: "sku_code", reason: "SKU code missing — row skipped" },
        { row: 83, field: "quantity", reason: "Non-numeric value in quantity column" },
      ]
    : [],
}));

// ─── Seasonality ─────────────────────────────────────────────────────────────
export const mockSeasonalityRules: SeasonalityRule[] = [
  { id: "sr_1", orgId: "org_1", scope: "category", targetRef: "Confectionery", label: "Diwali season", startDate: "2025-10-12", endDate: "2025-10-24", multiplier: 2.5 },
  { id: "sr_2", orgId: "org_1", scope: "global", label: "Ganesh Chaturthi", startDate: "2025-08-22", endDate: "2025-09-02", multiplier: 1.8 },
];

// ─── Velocity history (for sparkline/chart) ───────────────────────────────────
export function mockVelocityHistory(skuId: string, locationId: string): { date: string; sold: number; stock: number }[] {
  const baseVelocity: Record<string, number> = {
    sku_1: 15, sku_2: 8, sku_3: 5, sku_4: 4, sku_5: 6,
    sku_6: 4, sku_7: 2, sku_8: 2, sku_9: 7, sku_10: 1, sku_12: 3,
  };
  const v = baseVelocity[skuId] ?? 3;
  return Array.from({ length: 28 }, (_, i) => {
    const d = subDays(today, 27 - i);
    const noise = Math.round((Math.random() - 0.5) * v * 0.6);
    return {
      date: format(d, "dd MMM"),
      sold: Math.max(0, Math.round(v + noise)),
      stock: Math.max(0, Math.round(v * (28 - i) * 1.2 + noise * 3)),
    };
  });
}
