import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { ApiError, request } from "./http-client";

const userSchema = z.object({ name: z.string() });
const fetchMock = vi.fn<typeof fetch>();

function respondWith(body: unknown, status = 200) {
  fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));
  vi.stubGlobal("fetch", fetchMock);
}

describe("request", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    fetchMock.mockReset();
  });

  it("retourne la réponse validée par le schéma", async () => {
    respondWith({ name: "Ada" });

    await expect(request("/users/1", { schema: userSchema })).resolves.toEqual({
      name: "Ada",
    });
  });

  it("préfixe le chemin avec l'URL d'API en gardant son sous-chemin", async () => {
    respondWith({ name: "Ada" });

    await request("/users/1", {
      schema: userSchema,
      baseUrl: "https://example.com/api",
    });

    expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
      "https://example.com/api/users/1",
    );
  });

  it("envoie le corps en JSON", async () => {
    respondWith({ name: "Ada" });

    await request("/users", {
      schema: userSchema,
      method: "POST",
      body: { name: "Ada" },
    });

    const init = fetchMock.mock.calls[0]?.[1];
    expect(init?.body).toBe('{"name":"Ada"}');
    expect(new Headers(init?.headers).get("content-type")).toBe(
      "application/json",
    );
  });

  it("valide undefined quand la réponse est un 204", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      request("/users/1", { schema: z.undefined(), method: "DELETE" }),
    ).resolves.toBeUndefined();
  });

  it("lève une erreur http avec le statut quand la réponse est en échec", async () => {
    respondWith({}, 404);

    await expect(
      request("/users/1", { schema: userSchema }),
    ).rejects.toMatchObject({ kind: "http", status: 404 });
  });

  it("lève une erreur network quand l'appel échoue", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      request("/users/1", { schema: userSchema }),
    ).rejects.toMatchObject({ kind: "network" });
  });

  it("laisse passer l'annulation d'une requête", async () => {
    fetchMock.mockRejectedValue(new DOMException("aborted", "AbortError"));
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      request("/users/1", { schema: userSchema }),
    ).rejects.toMatchObject({ name: "AbortError" });
  });

  it.each([
    ["ne respecte pas le schéma", JSON.stringify({ name: 1 })],
    ["n'est pas du JSON", "<html>"],
  ])("lève une erreur format quand la réponse %s", async (_case, body) => {
    fetchMock.mockResolvedValue(new Response(body));
    vi.stubGlobal("fetch", fetchMock);

    const failure = request("/users/1", { schema: userSchema });

    await expect(failure).rejects.toBeInstanceOf(ApiError);
    await expect(failure).rejects.toMatchObject({ kind: "format" });
  });
});
