"use client";

/**
 * This route mounts the Sanity Studio at /admin.
 * All sub-paths under /admin (tools, deep links) are handled by the catch-all segment.
 */

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export const dynamic = "force-static";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
