import { defineCliConfig } from "sanity/cli";
import { apiVersion, dataset, projectId } from "./src/sanity/env";

export default defineCliConfig({
  api: { projectId, dataset },
  studioHost: "portfolio",
  autoUpdates: true,
});

export { apiVersion };
