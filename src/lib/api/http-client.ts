import type { z } from "zod";

import { clientEnv } from "@/lib/env/client-env";

export type ApiErrorKind = "network" | "http" | "format";

export class ApiError extends Error {
  constructor(
    readonly kind: ApiErrorKind,
    message: string,
    readonly status?: number,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "ApiError";
  }
}

type RequestOptions<Data> = Omit<RequestInit, "body"> & {
  schema: z.ZodType<Data>;
  body?: unknown;
  baseUrl?: string;
};

async function send(url: URL, init: RequestInit): Promise<Response> {
  try {
    return await fetch(url, init);
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new ApiError("network", `Appel impossible : ${url}`, undefined, {
      cause: error,
    });
  }
}

async function readBody(response: Response): Promise<unknown> {
  if (response.status === 204) return undefined;
  try {
    return await response.json();
  } catch (error) {
    throw new ApiError("format", "Réponse non JSON", response.status, {
      cause: error,
    });
  }
}

export async function request<Data>(
  path: string,
  {
    schema,
    body,
    headers,
    baseUrl = clientEnv.NEXT_PUBLIC_API_URL,
    ...init
  }: RequestOptions<Data>,
): Promise<Data> {
  const url = new URL(
    path.replace(/^\//, ""),
    `${baseUrl.replace(/\/$/, "")}/`,
  );
  const requestHeaders = new Headers(headers);
  if (body !== undefined && !requestHeaders.has("content-type")) {
    requestHeaders.set("content-type", "application/json");
  }

  const response = await send(url, {
    ...init,
    headers: requestHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    throw new ApiError(
      "http",
      `Réponse ${response.status} : ${url}`,
      response.status,
    );
  }

  const result = schema.safeParse(await readBody(response));
  if (!result.success) {
    throw new ApiError("format", "Réponse inattendue", response.status, {
      cause: result.error,
    });
  }
  return result.data;
}
