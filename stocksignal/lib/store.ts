"use client";
import { create } from "zustand";
import type { Forecast, Reorder, SeasonalityRule, DashboardFilter } from "./types";
import {
  mockForecasts as initialForecasts,
  mockReorders as initialReorders,
  mockSeasonalityRules,
} from "./mock-data";

interface StockSignalState {
  // ─── Existing state (other pages depend on this) ──────────────────────────
  selectedLocationId: string | null;
  setSelectedLocation: (id: string | null) => void;

  forecasts: Forecast[];
  reorders: Reorder[];
  seasonalityRules: SeasonalityRule[];

  markOrdered: (forecastId: string, qty: number, supplier?: string, expectedDate?: string) => void;
  markReceived: (reorderId: string) => void;
  updateForecastQty: (forecastId: string, qty: number) => void;

  // ─── Dashboard-specific state ─────────────────────────────────────────────
  filterStatus: DashboardFilter;
  setFilterStatus: (s: DashboardFilter) => void;

  festivalMode: boolean;
  toggleFestivalMode: () => void;

  syncFailed: boolean;
  setSyncFailed: (v: boolean) => void;

  userRole: "owner" | "manager";
  toggleRole: () => void;

  firstRun: boolean;
  setFirstRun: (v: boolean) => void;

  isLoading: boolean;
  setLoading: (v: boolean) => void;

  snoozed: string[];
  snoozeToggle: (forecastId: string) => void;

  openReorderForm: string | null;
  setOpenReorderForm: (id: string | null) => void;

  pendingQtys: Record<string, number>;
  setPendingQty: (forecastId: string, qty: number) => void;

  showDetail: string | null;
  setShowDetail: (id: string | null) => void;
}

export const useStore = create<StockSignalState>((set, get) => ({
  // ─── Existing ─────────────────────────────────────────────────────────────
  selectedLocationId: null,
  setSelectedLocation: (id) => set({ selectedLocationId: id }),

  forecasts: initialForecasts,
  reorders: initialReorders,
  seasonalityRules: mockSeasonalityRules,

  markOrdered: (forecastId, qty, supplier, expectedDate) => {
    const fc = get().forecasts.find(f => f.id === forecastId);
    if (!fc) return;
    const newReorder: Reorder = {
      id: `ro_${Date.now()}`,
      skuId: fc.skuId,
      locationId: fc.locationId,
      sku: fc.sku,
      location: fc.location,
      qty,
      supplier,
      expectedDate: expectedDate ?? new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      status: "ordered",
      createdBy: "u1",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    set(s => ({
      reorders: [newReorder, ...s.reorders],
      forecasts: s.forecasts.map(f =>
        f.id === forecastId ? { ...f, onOrder: f.onOrder + qty } : f,
      ),
      openReorderForm: null,
    }));
  },

  markReceived: (reorderId) => {
    set(s => ({
      reorders: s.reorders.map(r =>
        r.id === reorderId ? { ...r, status: "received", receivedAt: new Date().toISOString().slice(0, 10) } : r,
      ),
    }));
  },

  updateForecastQty: (forecastId, qty) => {
    set(s => ({
      forecasts: s.forecasts.map(f =>
        f.id === forecastId ? { ...f, suggestedReorderQty: qty } : f,
      ),
    }));
  },

  // ─── Dashboard ────────────────────────────────────────────────────────────
  filterStatus: "all",
  setFilterStatus: (s) => set({ filterStatus: s, openReorderForm: null }),

  festivalMode: false,
  toggleFestivalMode: () => set(s => ({ festivalMode: !s.festivalMode })),

  syncFailed: true,
  setSyncFailed: (v) => set({ syncFailed: v }),

  userRole: "owner",
  toggleRole: () => set(s => ({
    userRole: s.userRole === "owner" ? "manager" : "owner",
    selectedLocationId: null,
  })),

  firstRun: false,
  setFirstRun: (v) => set({ firstRun: v }),

  isLoading: false,
  setLoading: (v) => set({ isLoading: v }),

  snoozed: [],
  snoozeToggle: (forecastId) => set(s => ({
    snoozed: s.snoozed.includes(forecastId)
      ? s.snoozed.filter(id => id !== forecastId)
      : [...s.snoozed, forecastId],
  })),

  openReorderForm: null,
  setOpenReorderForm: (id) => set({ openReorderForm: id }),

  pendingQtys: {},
  setPendingQty: (forecastId, qty) => set(s => ({
    pendingQtys: { ...s.pendingQtys, [forecastId]: qty },
  })),

  showDetail: null,
  setShowDetail: (id) => set({ showDetail: id }),
}));
