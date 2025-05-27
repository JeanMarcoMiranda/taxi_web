import type { User } from "@/core/websocket";
import { create } from "zustand";

interface DriversState {
  drivers: User[] | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  addDriver: (driver: User) => void;
  updateDriverLocation: (userId: number, latitude: number, longitude: number) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  clearDrivers: () => void;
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
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearDrivers: () => set({ drivers: null, error: null }),
}));