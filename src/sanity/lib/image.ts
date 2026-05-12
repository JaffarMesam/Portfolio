import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId, dataset });

export const urlFor = (source: SanityImageSource) => builder.image(source);

export const imageUrl = (source: SanityImageSource | undefined | null) => {
  if (!source) return null;
  return builder.image(source).auto("format").fit("max").url();
};
