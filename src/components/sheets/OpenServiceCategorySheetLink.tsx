"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { useServiceCategorySheet } from "./ServiceCategorySheetProvider";
import type { ServiceCategoryId } from "@/types/content";

type OpenServiceCategorySheetLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  categoryId: ServiceCategoryId;
  title?: string;
  children: ReactNode;
};

export function OpenServiceCategorySheetLink({
  categoryId,
  title,
  children,
  onClick,
  ...props
}: OpenServiceCategorySheetLinkProps) {
  const sheet = useServiceCategorySheet();
  const fallbackHref = `/services#${categoryId}`;

  return (
    <Link
      href={fallbackHref}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || !sheet) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        sheet.openCategory(categoryId, title);
      }}
    >
      {children}
    </Link>
  );
}