import { create } from 'zustand';
import type { Service } from '@/core/websocket';

interface ServicesState {
  services: Service[] | null;
  isLoading: boolean;
  isLoadingCancel: boolean;
  error: string | null;

  // Actions
  setServices: (services: Service[] | null) => void;
  setLoading: (isLoading: boolean) => void;
  setLoadingCancel: (isLoadingCancel: boolean) => void;
  setError: (error: string | null) => void;
  clearServices: () => void;
}

export const useServicesStore = create<ServicesState>()((set) => ({
  services: null,
  isLoading: false,
  isLoadingCancel: false,
  error: null,

  setServices: (services) => set({ services }),
  setLoading: (isLoading) => set({ isLoading }),
  setLoadingCancel: (isLoadingCancel) => set({ isLoadingCancel }),
  setError: (error) => set({ error }),
  clearServices: () => set({ services: null, error: null }),
}));