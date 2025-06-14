import type { Driver } from "@/core/websocket";
import { create } from "zustand";

interface DriversState {
  drivers: Driver[] | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  addDriver: (driver: Driver) => void;
  updateDriverLocation: (userId: number, latitude: number, longitude: number) => void;
  setDrivers: (drivers: Driver[]) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  clearDrivers: () => void;
  updateDriverPresenceStatus: (userId: number, status: 'online' | 'offline') => void;
}

export const useDriversStore = create<DriversState>()((set) => ({
  drivers: null,
  isLoading: false,
  error: null,

  addDriver: (driver) =>
    set((state) => ({
      drivers: state.drivers ? [...state.drivers, driver] : [driver],
    })),
  updateDriverLocation: (userId, latitude, longitude) =>
    set((state) => ({
      drivers: state.drivers
        ? state.drivers.map((driver) =>
          driver.id === userId ? { ...driver, latitude, longitude } : driver
        )
        : state.drivers,
    })),
  setDrivers: (drivers) =>
    set({ drivers, error: null }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearDrivers: () => set({ drivers: null, error: null }),
  updateDriverPresenceStatus: (userId: number, status: "online" | "offline") =>
    set((state) => ({
      drivers: state.drivers
        ? state.drivers.map((driver) =>
            driver.id === userId
              ? { ...driver, presence_status: status }
              : driver
          )
        : state.drivers,
    })),
}));