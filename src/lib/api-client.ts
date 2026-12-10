import type { ZodType } from "zod";
import { env } from "@/lib/env";

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(message: string, status: number, body?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

type ApiRequestOptions = Omit<RequestInit, "body"> & { body?: unknown };

/**
 * Typed fetch wrapper. The response is parsed with the schema you pass in, so
 * a backend that changes shape fails here rather than deep inside a component.
 */
export async function apiRequest<T>(
  path: string,
  schema: ZodType<T>,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { body, headers, ...rest } = options;

  const response = await fetch(new URL(path, env.VITE_API_URL), {
    ...rest,
    headers: {
      accept: "application/json",
      ...(body === undefined ? {} : { "content-type": "application/json" }),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const raw: unknown = response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(`Request to ${path} failed with ${response.status}`, response.status, raw);
  }

  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new ApiError(`Unexpected response shape from ${path}`, response.status, result.error);
  }

  return result.data;
}
