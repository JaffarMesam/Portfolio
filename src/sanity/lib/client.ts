import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

const isDev = process.env.NODE_ENV !== "production";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // In dev, hit the API directly so freshly-published content shows up immediately.
  // In prod, use the CDN for speed.
  useCdn: !isDev,
  perspective: "published",
});
