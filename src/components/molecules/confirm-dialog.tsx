"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";

import { Button, Dialog, Text } from "@/components/atoms";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  onConfirm: () => void;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  onConfirm,
}: ConfirmDialogProps) {
  const t = useTranslations("common.actions");
  const titleId = useId();
  const descriptionId = useId();

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <Text as="h2" variant="heading" id={titleId}>
        {title}
      </Text>
      <Text tone="muted" id={descriptionId}>
        {description}
      </Text>
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={() => onOpenChange(false)}>
          {t("cancel")}
        </Button>
        <Button variant="destructive" onClick={onConfirm}>
          {t("confirm")}
        </Button>
      </div>
    </Dialog>
  );
}
