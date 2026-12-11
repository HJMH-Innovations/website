"use client";

import { buildServiceSheetPayload } from "@/components/sheets/build-service-sheet-payload";
import { CategoryDetailSheet } from "@/components/sheets/CategoryDetailSheet";
import { parseServiceCategoryFromHref } from "@/components/sheets/sheet-hash";
import { useCategoryDetailSheet } from "@/components/sheets/useCategoryDetailSheet";
import type { SitePageId } from "@/content/pages";
import type { ServiceCategoryId } from "@/types/content";
import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";

type ServiceCategorySheetContextValue = {
  openCategory: (id: ServiceCategoryId, title?: string) => void;
};

function serviceClosingPageId(pageId: SitePageId): SitePageId {
  if (pageId === "home" || pageId === "services" || pageId === "works") return pageId;
  return "services";
}

const ServiceCategorySheetContext = createContext<ServiceCategorySheetContextValue | null>(null);

export function useServiceCategorySheet() {
  return useContext(ServiceCategorySheetContext);
}

type ServiceCategorySheetProviderProps = {
  pageId: SitePageId;
  children: ReactNode;
};

export function ServiceCategorySheetProvider({ pageId, children }: ServiceCategorySheetProviderProps) {
  const listenForInboundHash = pageId !== "works";

  const resolve = useCallback((id: ServiceCategoryId, hint?: { title?: string }) => {
    return buildServiceSheetPayload(id, hint?.title);
  }, []);

  const { open, payload, openCategory, close } = useCategoryDetailSheet({
    resolve,
    listenForInboundHash,
  });

  const openWithTitle = useCallback(
    (id: ServiceCategoryId, title?: string) => {
      openCategory(id, title ? { title } : undefined);
    },
    [openCategory],
  );

  const contextValue = useMemo(() => ({ openCategory: openWithTitle }), [openWithTitle]);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement;
      const link = target.closest("a[href]");
      if (!link) return;
      const categoryId = parseServiceCategoryFromHref(link.getAttribute("href") ?? "");
      if (!categoryId) return;
      event.preventDefault();
      const title = link.textContent?.trim() || undefined;
      openWithTitle(categoryId, title);
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [openWithTitle]);

  return (
    <ServiceCategorySheetContext.Provider value={contextValue}>
      {children}
      <CategoryDetailSheet
        sheetId="service-sheet"
        closeLabel="Close service details"
        closingPageId={serviceClosingPageId(pageId)}
        open={open}
        payload={payload}
        onClose={close}
      />
    </ServiceCategorySheetContext.Provider>
  );
}