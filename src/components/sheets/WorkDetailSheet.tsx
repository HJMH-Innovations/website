"use client";

import { buildWorkSheetPayload } from "@/components/sheets/build-work-sheet-payload";
import { CategoryDetailSheet } from "@/components/sheets/CategoryDetailSheet";
import { useCategoryDetailSheet, type CategorySheetOpenHint } from "@/components/sheets/useCategoryDetailSheet";
import type { ServiceCategoryId } from "@/types/content";
import { createContext, useCallback, useContext, type ReactNode } from "react";

type WorkSheetHint = {
  title: string;
  categoryLabel: string;
  imageFile: string;
};

type WorkDetailSheetContextValue = {
  openWork: (id: ServiceCategoryId, hint: WorkSheetHint) => void;
};

const WorkDetailSheetContext = createContext<WorkDetailSheetContextValue | null>(null);

export function useWorkDetailSheet() {
  const ctx = useContext(WorkDetailSheetContext);
  if (!ctx) throw new Error("useWorkDetailSheet must be used within WorkDetailSheetProvider");
  return ctx;
}

export function WorkDetailSheetProvider({ children }: { children: ReactNode }) {
  const resolve = useCallback((id: ServiceCategoryId, hint?: CategorySheetOpenHint) => {
    return buildWorkSheetPayload(id, hint);
  }, []);

  const { open, payload, openCategory, close } = useCategoryDetailSheet({
    resolve,
    listenForInboundHash: false,
  });

  const openWork = useCallback(
    (id: ServiceCategoryId, hint: WorkSheetHint) => {
      openCategory(id, hint);
    },
    [openCategory],
  );

  return (
    <WorkDetailSheetContext.Provider value={{ openWork }}>
      {children}
      <CategoryDetailSheet
        sheetId="work-sheet"
        closeLabel="Close work details"
        closingPageId="works"
        open={open}
        payload={payload}
        onClose={close}
      />
    </WorkDetailSheetContext.Provider>
  );
}