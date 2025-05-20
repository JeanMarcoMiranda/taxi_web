import type React from "react";
import { useSheetStore } from "./store";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../ui/sheet";


export const GlobalSheet: React.FC = () => {
  const { isOpen, title, content, description, closeSheet } = useSheetStore();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => {
      if (!open) closeSheet();
    }}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description && <SheetDescription>{description}</SheetDescription>}
        </SheetHeader>

        <div className="mt-6">
          {content}
        </div>
      </SheetContent>
    </Sheet>
  );
}