"use client";

import type { SitePageId } from "@/content/pages";
import type { SheetPayload } from "@/types/content";
import { DetailSheet } from "./DetailSheet";

type CategoryDetailSheetProps = {
  sheetId: string;
  closeLabel: string;
  closingPageId: SitePageId;
  open: boolean;
  payload: SheetPayload | null;
  onClose: () => void;
};

export function CategoryDetailSheet({
  sheetId,
  closeLabel,
  closingPageId,
  open,
  payload,
  onClose,
}: CategoryDetailSheetProps) {
  return (
    <DetailSheet
      id={sheetId}
      closeLabel={closeLabel}
      open={open}
      details={payload}
      closingPageId={closingPageId}
      onClose={onClose}
    />
  );
}