"use client";

import { ArrowRight, CircleHelp, Plus } from "lucide-react";
import { useTranslations } from "next-intl";

import { Badge, Button, Placeholder, Text } from "@/components/atoms";
import { Tooltip } from "@/components/molecules";

import { ShowcaseSection } from "./showcase-section";

const TEXT_VARIANTS = [
  "display",
  "heading",
  "subheading",
  "body",
  "label",
  "caption",
  "eyebrow",
] as const;
const BUTTON_VARIANTS = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
] as const;
const BADGE_TONES = ["neutral", "success", "warning", "danger"] as const;

export function BasicsShowcase() {
  const t = useTranslations("showcase.basics");

  return (
    <div className="grid gap-4">
      <ShowcaseSection title={t("typography")}>
        {TEXT_VARIANTS.map((variant) => (
          <Text key={variant} variant={variant}>
            {t("sample", { variant })}
          </Text>
        ))}
      </ShowcaseSection>
      <ShowcaseSection title={t("buttons")}>
        <div className="flex flex-wrap gap-2">
          {BUTTON_VARIANTS.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
          <Button iconLeft={<Plus aria-hidden="true" />}>
            {t("iconLeft")}
          </Button>
          <Button iconRight={<ArrowRight aria-hidden="true" />}>
            {t("iconRight")}
          </Button>
          <Button disabled>{t("disabled")}</Button>
        </div>
      </ShowcaseSection>
      <ShowcaseSection title={t("badges")}>
        <div className="flex gap-2">
          {BADGE_TONES.map((tone) => (
            <Badge key={tone} tone={tone}>
              {tone}
            </Badge>
          ))}
        </div>
      </ShowcaseSection>
      <ShowcaseSection title={t("misc")}>
        <div className="flex items-center gap-4">
          <Tooltip content={t("tooltip")}>
            {(triggerProps) => (
              <Button
                variant="outline"
                size="icon"
                aria-label={t("help")}
                {...triggerProps}
              >
                <CircleHelp aria-hidden="true" />
              </Button>
            )}
          </Tooltip>
          <Text as="span">
            {t("emptyValue")} <Placeholder />
          </Text>
        </div>
      </ShowcaseSection>
    </div>
  );
}
