"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

import { Text } from "@/components/atoms";

export function NotFoundContent() {
  const t = useTranslations("common.notFound");

  return (
    <main className="grid min-h-svh place-content-center justify-items-center gap-2 px-4 text-center">
      <Text as="h1" variant="display">
        {t("title")}
      </Text>
      <Text tone="muted">{t("description")}</Text>
      <Link href="/" className="underline underline-offset-4">
        <Text as="span" variant="label">
          {t("backHome")}
        </Text>
      </Link>
    </main>
  );
}
