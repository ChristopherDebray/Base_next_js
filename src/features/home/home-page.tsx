"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/atoms";
import { ConfirmDialog, Pagination, SearchInput } from "@/components/molecules";
import { PageHeader, useToast } from "@/components/organisms";
import { PageTemplate } from "@/components/templates";

import { ItemsTable } from "./components/items-table";
import { demoItems } from "./data/items";
import { useItemsView } from "./hooks/use-items-view";
import type { Item, ItemStatus } from "./schemas/item-schema";

const STATUS_FILTERS: ("" | ItemStatus)[] = ["", "active", "archived"];

export function HomePage() {
  const t = useTranslations("home");
  const tCommon = useTranslations("common");

  const [items, setItems] = useState<Item[]>(demoItems);
  const [itemToDelete, setItemToDelete] = useState<Item | null>(null);

  const view = useItemsView(items);
  const { toast } = useToast();

  const confirmDelete = () => {
    if (!itemToDelete) return;
    setItems((current) =>
      current.filter((item) => item.id !== itemToDelete.id),
    );
    setItemToDelete(null);
    toast({
      message: t("delete.success", { name: itemToDelete.name }),
      tone: "success",
    });
  };

  return (
    <PageTemplate
      header={<PageHeader title={t("title")} description={t("description")} />}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <SearchInput
            aria-label={t("search.label")}
            placeholder={tCommon("search.placeholder")}
            value={view.search}
            onChange={(event) => view.setSearch(event.target.value)}
          />
        </div>
        <div
          role="group"
          aria-label={t("filters.label")}
          className="flex gap-2"
        >
          {STATUS_FILTERS.map((status) => (
            <Button
              key={status}
              size="sm"
              variant={view.statusFilter === status ? "primary" : "outline"}
              aria-pressed={view.statusFilter === status}
              onClick={() => view.setStatusFilter(status)}
            >
              {status === "" ? t("filters.all") : t(`status.${status}`)}
            </Button>
          ))}
        </div>
      </div>
      <ItemsTable
        items={view.visibleItems}
        sortColumn={view.sortColumn}
        direction={view.direction}
        onSort={view.toggleSort}
        onDelete={setItemToDelete}
      />
      <Pagination
        page={view.page}
        pageCount={view.pageCount}
        onPageChange={view.setPage}
      />
      <ConfirmDialog
        open={itemToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setItemToDelete(null);
        }}
        title={t("delete.title", { name: itemToDelete?.name ?? "" })}
        description={t("delete.description")}
        onConfirm={confirmDelete}
      />
    </PageTemplate>
  );
}
