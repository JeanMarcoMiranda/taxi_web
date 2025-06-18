"use client";

import { useEffect, useRef, useState } from "react";
import { useDialogStore } from "./store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "../ui/dialog";
import { Button } from "../ui/button";
import {
  AlertTriangle,
  CheckCircle,
  Info,
  AlertCircle,
  Loader2
} from "lucide-react";

const variantConfig = {
  default: {
    iconColor: "text-blue-500",
    titleColor: "text-gray-900",
    confirmVariant: "default" as const,
    bgAccent: "bg-blue-50",
  },
  destructive: {
    iconColor: "text-red-500",
    titleColor: "text-red-900",
    confirmVariant: "destructive" as const,
    bgAccent: "bg-red-50",
  },
  success: {
    iconColor: "text-green-500",
    titleColor: "text-green-900",
    confirmVariant: "default" as const,
    bgAccent: "bg-green-50",
  },
  warning: {
    iconColor: "text-amber-500",
    titleColor: "text-amber-900",
    confirmVariant: "default" as const,
    bgAccent: "bg-amber-50",
  },
  info: {
    iconColor: "text-blue-500",
    titleColor: "text-blue-900",
    confirmVariant: "default" as const,
    bgAccent: "bg-blue-50",
  },
};

const defaultIcons = {
  default: <Info className="h-5 w-5" />,
  destructive: <AlertTriangle className="h-5 w-5" />,
  success: <CheckCircle className="h-5 w-5" />,
  warning: <AlertCircle className="h-5 w-5" />,
  info: <Info className="h-5 w-5" />,
};

const sizeClasses = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  full: "sm:max-w-4xl",
};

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
    variant = "default",
    size = "md",
    showActions = true,
    showCancel = true,
    showConfirm = true,
    closeOnOutsideClick = true,
    icon,
  } = useDialogStore();

  const [isProcessing, setIsProcessing] = useState(false);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  const config = variantConfig[variant];
  const defaultIcon = defaultIcons[variant];

  useEffect(() => {
    if (isOpen) {
      // Focus en el botón más apropiado según el contexto
      if (variant === "destructive" && showCancel) {
        cancelButtonRef.current?.focus();
      } else if (showConfirm) {
        confirmButtonRef.current?.focus();
      } else if (showCancel) {
        cancelButtonRef.current?.focus();
      }
    }
  }, [isOpen, variant, showCancel, showConfirm]);

  const handleConfirm = async () => {
    if (!onConfirm) {
      closeDialog();
      return;
    }

    try {
      setIsProcessing(true);
      const result = onConfirm();

      // Si onConfirm retorna una promesa, la esperamos
      if (result instanceof Promise) {
        await result;
      }

      closeDialog();
    } catch (error) {
      console.error("Error en confirmación del diálogo:", error);
      // No cerramos el diálogo si hay error
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    closeDialog();
  };

  const handleOpenChange = (open: boolean) => {
    if (!open && closeOnOutsideClick && !isProcessing && !loading) {
      handleCancel();
    }
  };

  const isLoading = loading || isProcessing;

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        className={`${sizeClasses[size]} transition-all duration-200 ease-in-out`}
        onPointerDownOutside={(e) => {
          if (!closeOnOutsideClick || isLoading) {
            e.preventDefault();
          }
        }}
        onEscapeKeyDown={(e) => {
          if (isLoading) {
            e.preventDefault();
          }
        }}
      >
        <DialogHeader className="space-y-3">
          {(title || icon || defaultIcon) && (
            <div className="flex items-start gap-3">
              {(icon || defaultIcon) && (
                <div className={`p-2 rounded-full ${config.bgAccent} flex-shrink-0 mt-0.5`}>
                  <span className={config.iconColor}>
                    {icon || defaultIcon}
                  </span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                {title && (
                  <DialogTitle className={`text-left ${config.titleColor} text-lg font-semibold leading-6`}>
                    {title}
                  </DialogTitle>
                )}
                {description && (
                  <DialogDescription className="text-left text-gray-600 mt-1 leading-5">
                    {description}
                  </DialogDescription>
                )}
              </div>
            </div>
          )}
        </DialogHeader>

        {content && (
          <div className="py-2">
            <div className="text-sm text-gray-700 leading-relaxed">
              {content}
            </div>
          </div>
        )}

        {showActions && (showCancel || showConfirm) && (
          <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 mt-6">
            {showCancel && (
              <Button
                variant="outline"
                ref={cancelButtonRef}
                onClick={handleCancel}
                disabled={isLoading}
                className="w-full sm:w-auto transition-all duration-200"
              >
                {cancelText}
              </Button>
            )}

            {showConfirm && (
              <Button
                variant={config.confirmVariant}
                ref={confirmButtonRef}
                onClick={handleConfirm}
                disabled={isLoading}
                className="w-full sm:w-auto transition-all duration-200 relative"
              >
                {isLoading && (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                )}
                {isLoading ? "Procesando..." : confirmText}
              </Button>
            )}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// Tipos de utilidad para mejor DX
export type DialogConfig = Parameters<typeof useDialogStore.getState>["openDialog"] extends (config: infer T) => void ? T : never;

// Helpers para casos comunes
export const dialogHelpers = {
  confirm: (config: Omit<DialogConfig, "variant">) =>
    useDialogStore.getState().openDialog({ ...config, variant: "default" }),

  alert: (config: Omit<DialogConfig, "variant" | "showCancel">) =>
    useDialogStore.getState().openDialog({
      ...config,
      variant: "info",
      showCancel: false,
      confirmText: config.confirmText || "Entendido"
    }),

  delete: (config: Omit<DialogConfig, "variant">) =>
    useDialogStore.getState().openDialog({
      ...config,
      variant: "destructive",
      confirmText: config.confirmText || "Eliminar"
    }),

  success: (config: Omit<DialogConfig, "variant" | "showCancel">) =>
    useDialogStore.getState().openDialog({
      ...config,
      variant: "success",
      showCancel: false,
      confirmText: config.confirmText || "Continuar"
    }),

  warning: (config: Omit<DialogConfig, "variant">) =>
    useDialogStore.getState().openDialog({
      ...config,
      variant: "warning"
    }),

  info: (config: Omit<DialogConfig, "variant" | "showActions">) =>
    useDialogStore.getState().openDialog({
      ...config,
      variant: "info",
      showActions: false
    }),
};
