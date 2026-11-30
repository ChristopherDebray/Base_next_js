"use client";

import { LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

interface SpinnerProps {
  /** Texte annoncé. Défaut : « Chargement… ». */
  label?: string;
  className?: string;
}

export function Spinner({ label, className }: SpinnerProps) {
  const t = useTranslations("common.states");

  return (
    <span role="status" data-slot="spinner" className="inline-flex">
      <LoaderCircle
        aria-hidden="true"
        className={cn("size-5 motion-safe:animate-spin", className)}
      />
      <span className="sr-only">{label ?? t("loading")}</span>
    </span>
  );
}
