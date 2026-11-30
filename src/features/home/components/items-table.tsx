"use client";

import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";

import {
  Badge,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  ValueOrPlaceholder,
} from "@/components/atoms";
import { SortableTableHead, type SortDirection } from "@/components/molecules";

import type { Item } from "../schemas/item-schema";
import type { SortColumn } from "../schemas/items-filters";

const STATUS_TONE = { active: "success", archived: "neutral" } as const;
const COLUMN_COUNT = 4;

interface ItemsTableProps {
  items: Item[];
  sortColumn: SortColumn;
  direction: SortDirection;
  onSort: (column: SortColumn) => void;
  onDelete: (item: Item) => void;
}

export function ItemsTable({
  items,
  sortColumn,
  direction,
  onSort,
  onDelete,
}: ItemsTableProps) {
  const t = useTranslations("home");
  const tActions = useTranslations("common.actions");

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <SortableTableHead
            column="name"
            label={t("table.columns.name")}
            sortedColumn={sortColumn}
            direction={direction}
            onSort={onSort}
          />
          <TableHead>{t("table.columns.description")}</TableHead>
          <SortableTableHead
            column="status"
            label={t("table.columns.status")}
            sortedColumn={sortColumn}
            direction={direction}
            onSort={onSort}
          />
          <TableHead>
            <span className="sr-only">{t("table.columns.actions")}</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.length === 0 ? (
          <TableRow>
            <TableCell colSpan={COLUMN_COUNT}>
              <Text tone="muted" role="status">
                {t("empty")}
              </Text>
            </TableCell>
          </TableRow>
        ) : (
          items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <Text as="span" variant="label">
                  {item.name}
                </Text>
              </TableCell>
              <TableCell>
                <Text as="span" tone="muted">
                  <ValueOrPlaceholder value={item.description} />
                </Text>
              </TableCell>
              <TableCell>
                <Badge tone={STATUS_TONE[item.status]}>
                  {t(`status.${item.status}`)}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  iconLeft={<Trash2 aria-hidden="true" />}
                  onClick={() => onDelete(item)}
                >
                  {tActions("delete")}
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
