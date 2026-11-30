"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button, Text } from "@/components/atoms";

interface ErrorStateProps {
  title?: string;
  description?: string;
  /** Affiche un bouton « Réessayer » quand il est fourni. */
  onRetry?: () => void;
}

export function ErrorState({ title, description, onRetry }: ErrorStateProps) {
  const t = useTranslations("common");

  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-2 px-4 py-8 text-center"
    >
      <TriangleAlert aria-hidden="true" className="size-6 text-destructive" />
      <Text variant="subheading">{title ?? t("states.errorTitle")}</Text>
      <Text tone="muted">{description ?? t("states.errorDescription")}</Text>
      {onRetry ? (
        <Button
          variant="outline"
          size="sm"
          iconLeft={<RotateCcw aria-hidden="true" />}
          onClick={onRetry}
        >
          {t("actions.retry")}
        </Button>
      ) : null}
    </div>
  );
}
