import "server-only";
import type { QueryParams } from "next-sanity";
import { client } from "./client";

const isDev = process.env.NODE_ENV !== "production";

export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  tags = [],
  revalidate = 30,
}: {
  query: string;
  params?: QueryParams;
  tags?: string[];
  revalidate?: number | false;
}): Promise<QueryResponse> {
  // In dev: always go fresh so editors see published content immediately.
  // In prod: use ISR with the provided revalidate window (default 30s) plus tag-based invalidation.
  const next = isDev
    ? { revalidate: 0 as const }
    : {
        revalidate,
        tags,
      };

  return client.fetch<QueryResponse>(query, params, { next });
}
