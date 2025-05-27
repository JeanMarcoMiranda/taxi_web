import { create } from 'zustand';
import type { Service } from '@/core/websocket';

interface ServicesState {
  services: Service[] | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  setServices: (services: Service[] | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  clearServices: () => void;
}

export const useServicesStore = create<ServicesState>()((set) => ({
  services: null,
  isLoading: false,
  error: null,

  setServices: (services) => set({ services }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearServices: () => set({ services: null, error: null }),
}));