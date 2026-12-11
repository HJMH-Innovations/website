"use client";

import type { ServiceCategoryId, SheetPayload } from "@/types/content";
import { useCallback, useEffect, useState } from "react";
import { getServiceCategoryHash, stripServiceCategoryHash } from "./sheet-hash";

export type CategorySheetOpenHint = {
  title?: string;
  categoryLabel?: string;
  imageFile?: string;
};

type CategoryDetailSheetOptions = {
  resolve: (id: ServiceCategoryId, hint?: CategorySheetOpenHint) => SheetPayload | null;
  /** Open from `location.hash` and then strip category hashes (not used on Our Works filters). */
  listenForInboundHash?: boolean;
};

export function useCategoryDetailSheet({ resolve, listenForInboundHash = false }: CategoryDetailSheetOptions) {
  const [open, setOpen] = useState(false);
  const [payload, setPayload] = useState<SheetPayload | null>(null);

  const openCategory = useCallback(
    (id: ServiceCategoryId, hint?: CategorySheetOpenHint) => {
      const next = resolve(id, hint);
      if (!next) return;
      setPayload(next);
      setOpen(true);
    },
    [resolve],
  );

  const close = useCallback(() => {
    setOpen(false);
    setPayload(null);
    stripServiceCategoryHash();
  }, []);

  const tryOpenFromHash = useCallback(() => {
    if (!listenForInboundHash) return;
    const slug = getServiceCategoryHash();
    if (!slug) return;
    openCategory(slug);
    stripServiceCategoryHash();
  }, [listenForInboundHash, openCategory]);

  useEffect(() => {
    if (!listenForInboundHash) return;
    tryOpenFromHash();
    window.addEventListener("hashchange", tryOpenFromHash);
    return () => window.removeEventListener("hashchange", tryOpenFromHash);
  }, [listenForInboundHash, tryOpenFromHash]);

  return { open, payload, openCategory, close };
}