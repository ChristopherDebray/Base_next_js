"use client";

import { useTranslations } from "next-intl";

import { Tabs } from "@/components/molecules";
import { PageHeader } from "@/components/organisms";
import { PageTemplate } from "@/components/templates";

import { BasicsShowcase } from "./components/basics-showcase";
import { DataShowcase } from "./components/data-showcase";
import { FeedbackShowcase } from "./components/feedback-showcase";
import { FormsShowcase } from "./components/forms-showcase";

export function ShowcasePage() {
  const t = useTranslations("showcase");

  return (
    <PageTemplate
      header={<PageHeader title={t("title")} description={t("description")} />}
    >
      <Tabs
        label={t("tabs.label")}
        tabs={[
          {
            value: "basics",
            label: t("tabs.basics"),
            content: <BasicsShowcase />,
          },
          {
            value: "forms",
            label: t("tabs.forms"),
            content: <FormsShowcase />,
          },
          {
            value: "feedback",
            label: t("tabs.feedback"),
            content: <FeedbackShowcase />,
          },
          { value: "data", label: t("tabs.data"), content: <DataShowcase /> },
        ]}
      />
    </PageTemplate>
  );
}
