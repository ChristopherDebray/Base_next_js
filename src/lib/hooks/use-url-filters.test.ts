import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  arrayFilter,
  pageFilter,
  textFilter,
} from "@/lib/utils/url-filter-codecs";

import { useUrlFilters } from "./use-url-filters";

let mockQuery = "";
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(mockQuery),
}));

const schema = {
  q: textFilter(),
  status: arrayFilter(),
  page: pageFilter(),
};

describe("useUrlFilters", () => {
  beforeEach(() => {
    mockQuery = "";
    window.history.replaceState({}, "", "/");
  });

  it("initialise les valeurs depuis la query de l'URL", () => {
    mockQuery = "q=abc&status=a,b&page=3";

    const { result } = renderHook(() => useUrlFilters(schema));

    expect(result.current.values).toEqual({
      q: "abc",
      status: ["a", "b"],
      page: 3,
    });
  });

  it("utilise les défauts quand la query est vide", () => {
    const { result } = renderHook(() => useUrlFilters(schema));

    expect(result.current.values).toEqual({ q: "", status: [], page: 1 });
  });

  it("écrit une valeur modifiée dans l'URL sans ajouter d'entrée d'historique", () => {
    const historyLength = window.history.length;
    const { result } = renderHook(() => useUrlFilters(schema));

    act(() => result.current.setValue("q", "abc"));

    expect(window.location.search).toBe("?q=abc");
    expect(window.history.length).toBe(historyLength);
  });

  it("retire de l'URL une valeur revenue à son défaut", () => {
    mockQuery = "q=abc";
    window.history.replaceState({}, "", "/?q=abc");
    const { result } = renderHook(() => useUrlFilters(schema));

    act(() => result.current.setValue("q", ""));

    expect(window.location.search).toBe("");
  });

  it("remet la page à 1 quand un autre filtre change", () => {
    mockQuery = "page=4";
    const { result } = renderHook(() =>
      useUrlFilters(schema, { pageKey: "page" }),
    );

    act(() => result.current.setValue("q", "abc"));

    expect(result.current.values.page).toBe(1);
  });

  it("conserve la page quand c'est la page qui change", () => {
    const { result } = renderHook(() =>
      useUrlFilters(schema, { pageKey: "page" }),
    );

    act(() => result.current.setValue("page", 2));

    expect(result.current.values.page).toBe(2);
  });

  it("garde dans l'URL un défaut significatif dès le premier rendu", () => {
    renderHook(() => useUrlFilters({ sort: textFilter("name") }));

    expect(window.location.search).toBe("?sort=name");
  });

  it("préserve les paramètres d'URL étrangers au schéma", () => {
    window.history.replaceState({}, "", "/?utm=x");
    const { result } = renderHook(() => useUrlFilters(schema));

    act(() => result.current.setValue("q", "abc"));

    expect(window.location.search).toContain("utm=x");
    expect(window.location.search).toContain("q=abc");
  });
});
