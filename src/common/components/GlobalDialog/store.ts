import type { ReactNode } from "react"
import { create } from "zustand"

type DialogState = {
  // Estado
  isOpen: boolean
  title?: string
  description?: string
  content?: ReactNode
  confirmText?: string
  cancelText?: string
  loading?: boolean

  // Acciones
  onConfirm?: () => void
  onCancel?: () => void
  openDialog: (config: Omit<DialogState, "isOpen" | "openDialog" | "closeDialog">) => void
  closeDialog: () => void
}

export const useDialogStore = create<DialogState>((set) => ({
  isOpen: false,
  openDialog: (config) => set({ ...config, isOpen: true }),
  closeDialog: () =>
    set({
      isOpen: false,
      title: undefined,
      description: undefined,
      content: undefined,
      confirmText: undefined,
      cancelText: undefined,
      loading: false,
      onConfirm: undefined,
      onCancel: undefined,
    }),
}))