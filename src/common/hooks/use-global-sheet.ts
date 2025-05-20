import type { ReactNode } from 'react';
import { useSheetStore } from '../components/globalSheet/store';

export const useGlobalSheet = () => {
  const { openSheet, closeSheet } = useSheetStore();

  const open = (params: {
    title: string;
    content: ReactNode;
    description?: string
  }) => {
    openSheet(params);
  };

  const close = () => {
    closeSheet();
  };

  return { open, close };
};
