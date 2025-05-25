import { create } from 'zustand';
import type { Service } from '@/core/websocket';

interface ServicesState {
  activeServices: Service[] | null;
  completedServices: Service[] | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  setActiveServices: (services: Service[] | null) => void;
  setCompletedServices: (services: Service[] | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  clearServices: () => void;
}

export const useServicesStore = create<ServicesState>()((set) => ({
  activeServices: null,
  completedServices: null,
  isLoading: false,
  error: null,

  setActiveServices: (services) => set({ activeServices: services }),
  setCompletedServices: (services) => set({ completedServices: services }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearServices: () => set({ activeServices: null, error: null }),
}));