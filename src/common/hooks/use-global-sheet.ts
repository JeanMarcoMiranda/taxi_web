import type { ReactNode } from 'react';
import { useSheetStore } from '../components/GlobalSheet/store';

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
