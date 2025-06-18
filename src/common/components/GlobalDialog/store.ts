import type { ReactNode } from "react";
import { create } from "zustand";

export type DialogVariant = "default" | "destructive" | "success" | "warning" | "info";
export type DialogSize = "sm" | "md" | "lg" | "xl" | "full";

type DialogState = {
  // Estado
  isOpen: boolean;
  title?: string;
  description?: string;
  content?: ReactNode;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;

  // Nuevas opciones de customización
  variant?: DialogVariant;
  size?: DialogSize;
  showActions?: boolean;
  showCancel?: boolean;
  showConfirm?: boolean;
  closeOnOutsideClick?: boolean;
  icon?: ReactNode;

  // Acciones
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
  openDialog: (config: Omit<DialogState, "isOpen" | "openDialog" | "closeDialog">) => void;
  closeDialog: () => void;
};

export const useDialogStore = create<DialogState>((set) => ({
  isOpen: false,
  variant: "default",
  size: "md",
  showActions: true,
  showCancel: true,
  showConfirm: true,
  closeOnOutsideClick: true,

  openDialog: (config) => set({
    ...config,
    isOpen: true,
    // Valores por defecto
    variant: config.variant ?? "default",
    size: config.size ?? "md",
    showActions: config.showActions ?? true,
    showCancel: config.showCancel ?? true,
    showConfirm: config.showConfirm ?? true,
    closeOnOutsideClick: config.closeOnOutsideClick ?? true,
  }),

  closeDialog: () =>
    set({
      isOpen: false,
      title: undefined,
      description: undefined,
      content: undefined,
      confirmText: undefined,
      cancelText: undefined,
      loading: false,
      variant: "default",
      size: "md",
      showActions: true,
      showCancel: true,
      showConfirm: true,
      closeOnOutsideClick: true,
      icon: undefined,
      onConfirm: undefined,
      onCancel: undefined,
    }),
}));