import { create } from 'zustand';
import type { ReactNode } from 'react';

interface SheetStore {
  // Estado
  isOpen: boolean;
  title: string;
  content: ReactNode | null;
  description?: string;

  // Acciones
  openSheet: (params: { title: string; content: ReactNode; description?: string }) => void;
  closeSheet: () => void;
}

export const useSheetStore = create<SheetStore>((set) => ({
  isOpen: false,
  title: '',
  content: null,
  description: undefined,

  openSheet: ({ title, content, description }) => set({
    isOpen: true,
    title,
    content,
    description
  }),

  closeSheet: () => set({
    isOpen: false
  })
}));