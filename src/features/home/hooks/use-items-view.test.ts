import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Item } from "../schemas/item-schema";
import { useItemsView } from "./use-items-view";

let mockQuery = "";
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(mockQuery),
}));

const items: Item[] = [
  { id: "1", name: "Éléphant", description: null, status: "active" },
  { id: "2", name: "Baleine", description: "Grande", status: "archived" },
  { id: "3", name: "Chat", description: null, status: "active" },
];

const idsOf = (visible: Item[]) => visible.map((item) => item.id);

describe("useItemsView", () => {
  beforeEach(() => {
    mockQuery = "";
    window.history.replaceState({}, "", "/");
    vi.useFakeTimers();
  });
  afterEach(() => vi.useRealTimers());

  it("trie par nom croissant par défaut", () => {
    const { result } = renderHook(() => useItemsView(items));
    expect(idsOf(result.current.visibleItems)).toEqual(["2", "3", "1"]);
  });

  it("ne mute pas la liste d'origine", () => {
    renderHook(() => useItemsView(items));
    expect(idsOf(items)).toEqual(["1", "2", "3"]);
  });

  it("inverse l'ordre quand on re-trie la même colonne", () => {
    const { result } = renderHook(() => useItemsView(items));

    act(() => result.current.toggleSort("name"));

    expect(result.current.direction).toBe("desc");
    expect(idsOf(result.current.visibleItems)).toEqual(["1", "3", "2"]);
    expect(window.location.search).toContain("dir=desc");
  });

  it("repasse en croissant quand on change de colonne", () => {
    mockQuery = "dir=desc";
    const { result } = renderHook(() => useItemsView(items));

    act(() => result.current.toggleSort("status"));

    expect(result.current.sortColumn).toBe("status");
    expect(result.current.direction).toBe("asc");
  });

  it("filtre par nom sans tenir compte des accents après le debounce", () => {
    const { result } = renderHook(() => useItemsView(items));

    act(() => result.current.setSearch("elephant"));
    expect(result.current.visibleItems).toHaveLength(3);

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(idsOf(result.current.visibleItems)).toEqual(["1"]);
    expect(window.location.search).toContain("q=elephant");
  });

  it("filtre aussi sur la description", () => {
    mockQuery = "q=grande";
    const { result } = renderHook(() => useItemsView(items));

    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(idsOf(result.current.visibleItems)).toEqual(["2"]);
  });

  it("filtre par statut", () => {
    const { result } = renderHook(() => useItemsView(items));

    act(() => result.current.setStatusFilter("archived"));

    expect(idsOf(result.current.visibleItems)).toEqual(["2"]);
  });

  const manyItems: Item[] = Array.from({ length: 7 }, (_, index) => ({
    id: String(index),
    name: `Item ${index}`,
    description: null,
    status: "active",
  }));

  it("découpe la liste en pages de 5", () => {
    const { result } = renderHook(() => useItemsView(manyItems));

    expect(result.current.pageCount).toBe(2);
    expect(result.current.visibleItems).toHaveLength(5);

    act(() => result.current.setPage(2));

    expect(idsOf(result.current.visibleItems)).toEqual(["5", "6"]);
  });

  it("revient en page 1 quand un filtre change", () => {
    mockQuery = "page=2";
    const { result } = renderHook(() => useItemsView(manyItems));

    act(() => result.current.setStatusFilter("active"));

    expect(result.current.page).toBe(1);
  });

  it("ramène une page hors limites à la dernière page", () => {
    mockQuery = "page=99";
    const { result } = renderHook(() => useItemsView(manyItems));

    expect(result.current.page).toBe(2);
  });

  it("ignore les valeurs d'URL invalides", () => {
    mockQuery = "sort=hack&dir=sideways&status=deleted";
    const { result } = renderHook(() => useItemsView(items));

    expect(result.current.sortColumn).toBe("name");
    expect(result.current.direction).toBe("asc");
    expect(result.current.statusFilter).toBe("");
  });
});
