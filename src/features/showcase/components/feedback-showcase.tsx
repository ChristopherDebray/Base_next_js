"use client";

import { useTranslations } from "next-intl";
import { useId, useState } from "react";

import { Button, Dialog, Skeleton, Spinner, Text } from "@/components/atoms";
import { ConfirmDialog, EmptyState, ErrorState } from "@/components/molecules";
import { useToast } from "@/components/organisms";

import { ShowcaseSection } from "./showcase-section";

const TOAST_TONES = ["default", "success", "danger"] as const;

export function FeedbackShowcase() {
  const t = useTranslations("showcase.feedback");
  const tActions = useTranslations("common.actions");
  const { toast } = useToast();
  const dialogTitleId = useId();
  const [openDialog, setOpenDialog] = useState<"simple" | "confirm" | null>(
    null,
  );
  const close = () => setOpenDialog(null);

  return (
    <div className="grid gap-4">
      <ShowcaseSection title={t("loading")}>
        <Spinner />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </ShowcaseSection>
      <ShowcaseSection title={t("toasts")}>
        <div className="flex gap-2">
          {TOAST_TONES.map((tone) => (
            <Button
              key={tone}
              variant="outline"
              onClick={() => toast({ message: t(`messages.${tone}`), tone })}
            >
              {t(`tones.${tone}`)}
            </Button>
          ))}
        </div>
      </ShowcaseSection>
      <ShowcaseSection title={t("dialogs")}>
        <div className="flex gap-2">
          <Button onClick={() => setOpenDialog("simple")}>
            {t("openDialog")}
          </Button>
          <Button
            variant="destructive"
            onClick={() => setOpenDialog("confirm")}
          >
            {t("openConfirm")}
          </Button>
        </div>
        <Dialog
          open={openDialog === "simple"}
          onOpenChange={close}
          aria-labelledby={dialogTitleId}
        >
          <Text as="h2" variant="heading" id={dialogTitleId}>
            {t("dialogTitle")}
          </Text>
          <Text tone="muted">{t("dialogBody")}</Text>
          <Button onClick={close}>{tActions("close")}</Button>
        </Dialog>
        <ConfirmDialog
          open={openDialog === "confirm"}
          onOpenChange={close}
          title={t("confirmTitle")}
          description={t("confirmBody")}
          onConfirm={() => {
            close();
            toast({ message: t("messages.success"), tone: "success" });
          }}
        />
      </ShowcaseSection>
      <ShowcaseSection title={t("states")}>
        <EmptyState title={t("emptyTitle")} description={t("emptyBody")} />
        <ErrorState onRetry={() => toast({ message: t("messages.default") })} />
      </ShowcaseSection>
    </div>
  );
}
