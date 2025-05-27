import type React from "react";
import { useSheetStore } from "./store";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../ui/sheet";


export const GlobalSheet: React.FC = () => {
  const { isOpen, title, content, description, closeSheet } = useSheetStore();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => {
      if (!open) closeSheet();
    }}>
      <SheetContent className="flex flex-col h-full">
        <SheetHeader>
          <SheetTitle className="text-lg font-bold">{title}</SheetTitle>
          {description && <SheetDescription className="text-sm text-muted-foreground">{description}</SheetDescription>}
        </SheetHeader>

        <div className="flex-1 overflow-y-auto mt-6">
          {content}
        </div>
      </SheetContent>
    </Sheet>
  );
}