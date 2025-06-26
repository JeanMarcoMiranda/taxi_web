import type {
  Driver,
  DriverDetailAndConnectionInfo
} from "@/core/websocket";
import { create } from "zustand";

interface DriversState {
  drivers: Driver[] | null;
  isLoading: boolean;
  driverDetails: DriverDetailAndConnectionInfo | null;
  isDetailsLoading: boolean;
  error: string | null;

  // Actions
  addDriver: (driver: Driver) => void;
  updateDriverLocation: (userId: number, latitude: number, longitude: number) => void;
  setDrivers: (drivers: Driver[]) => void;
  setDriverDetails: (details: DriverDetailAndConnectionInfo) => void;
  clearDriverDetails: () => void;
  setDetailsLoading: (isLoading: boolean) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  clearDrivers: () => void;
  updateDriverPresenceStatus: (userId: number, status: 'online' | 'offline' | 'to_pick_up' | 'waiting' | 'to_drop_off') => void;
}

export const useDriversStore = create<DriversState>()((set) => ({
  drivers: null,
  driverDetails: null,
  isDetailsLoading: false,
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
  setDriverDetails: (details) =>
    set({ driverDetails: details, isDetailsLoading: false }),
  clearDriverDetails: () =>
    set({ driverDetails: null, isDetailsLoading: false }),
  setDetailsLoading: (isDetailsLoading) => set({ isDetailsLoading }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearDrivers: () => set({ drivers: null, error: null }),
  updateDriverPresenceStatus: (userId: number, status: "online" | "offline" | "to_pick_up" | "waiting" | "to_drop_off") =>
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