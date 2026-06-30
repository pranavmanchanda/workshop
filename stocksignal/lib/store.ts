"use client";
import { create } from "zustand";
import type { Forecast, Reorder, SeasonalityRule } from "./types";
import {
  mockForecasts as initialForecasts,
  mockReorders as initialReorders,
  mockSeasonalityRules,
} from "./mock-data";

interface StockSignalState {
  selectedLocationId: string | null;
  setSelectedLocation: (id: string | null) => void;

  forecasts: Forecast[];
  reorders: Reorder[];
  seasonalityRules: SeasonalityRule[];

  markOrdered: (forecastId: string, qty: number, supplier?: string, expectedDate?: string) => void;
  markReceived: (reorderId: string) => void;
  updateForecastQty: (forecastId: string, qty: number) => void;
}

export const useStore = create<StockSignalState>((set, get) => ({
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
}));
