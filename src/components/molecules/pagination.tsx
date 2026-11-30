"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button, Text } from "@/components/atoms";

interface PaginationProps {
  /** Page courante, à partir de 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  const t = useTranslations("common.pagination");
  if (pageCount <= 1) return null;

  return (
    <nav
      aria-label={t("label")}
      className="flex items-center justify-end gap-3"
    >
      <Button
        variant="outline"
        size="sm"
        iconLeft={<ChevronLeft aria-hidden="true" />}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        {t("previous")}
      </Button>
      <Text as="span" tone="muted">
        {t("position", { page, pageCount })}
      </Text>
      <Button
        variant="outline"
        size="sm"
        iconRight={<ChevronRight aria-hidden="true" />}
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        {t("next")}
      </Button>
    </nav>
  );
}
