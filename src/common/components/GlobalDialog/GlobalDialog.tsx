"use client"

import { useEffect, useRef } from "react"
import { useDialogStore } from "./store"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog"
import { Button } from "../ui/button"

export function GlobalDialog() {
  const {
    isOpen,
    title,
    description,
    content,
    confirmText = "Confirmar",
    cancelText = "Cancelar",
    onConfirm,
    onCancel,
    closeDialog,
    loading,
  } = useDialogStore()

  const cancelButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (isOpen) cancelButtonRef.current?.focus()
  }, [isOpen])

  const handleConfirm = () => {
    if (onConfirm) onConfirm()
    closeDialog()
  }

  const handleCancel = () => {
    if (onCancel) onCancel()
    closeDialog()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeDialog()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          {title && <DialogTitle>{title}</DialogTitle>}
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        {content && <div className="py-2 text-sm text-muted-foreground">{content}</div>}

        <DialogFooter className="mt-4">
          <Button
            variant="outline"
            ref={cancelButtonRef}
            onClick={handleCancel}
            disabled={loading}
          >
            {cancelText}
          </Button>
          <Button onClick={handleConfirm} disabled={loading}>
            {loading ? "Cargando..." : confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
