"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/atoms";
import {
  Pagination,
  SearchInput,
  SortableTableHead,
  type SortDirection,
} from "@/components/molecules";
import { formatDateOnly } from "@/lib/utils/date-format";
import { matchesSearch } from "@/lib/utils/search";

import { demoMembers } from "../data/members";
import { ShowcaseSection } from "./showcase-section";

const PAGE_SIZE = 3;

export function DataShowcase() {
  const t = useTranslations("showcase.data");
  const locale = useLocale();
  const [search, setSearch] = useState("");
  const [direction, setDirection] = useState<SortDirection>("asc");
  const [requestedPage, setRequestedPage] = useState(1);

  const matching = demoMembers
    .filter((member) => matchesSearch(search, [member.name]))
    .sort((first, second) => first.name.localeCompare(second.name));
  if (direction === "desc") matching.reverse();
  const pageCount = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
  const page = Math.min(requestedPage, pageCount);

  return (
    <ShowcaseSection title={t("title")}>
      <SearchInput
        aria-label={t("search")}
        placeholder={t("search")}
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setRequestedPage(1);
        }}
      />
      <Table>
        <TableHeader>
          <TableRow>
            <SortableTableHead
              column="name"
              label={t("name")}
              sortedColumn="name"
              direction={direction}
              onSort={() => setDirection(direction === "asc" ? "desc" : "asc")}
            />
            <TableHead>{t("joinedAt")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {matching
            .slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
            .map((member) => (
              <TableRow key={member.name}>
                <TableCell>{member.name}</TableCell>
                <TableCell>{formatDateOnly(member.joinedAt, locale)}</TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
      <Pagination
        page={page}
        pageCount={pageCount}
        onPageChange={setRequestedPage}
      />
    </ShowcaseSection>
  );
}
