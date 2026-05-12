import Image from "next/image";
import type { PortableTextComponents } from "@portabletext/react";
import { imageUrl } from "@/sanity/lib/image";

export const portableComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const src = imageUrl(value);
      if (!src) return null;
      return (
        <figure className="my-6">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border">
            <Image
              src={src}
              alt={value?.alt || ""}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
          {value?.caption ? (
            <figcaption className="mt-2 text-center text-sm text-muted-foreground">
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },
    codeBlock: ({ value }) => (
      <pre className="my-6 overflow-x-auto rounded-xl border border-border bg-card/60 p-4 font-mono text-sm text-foreground">
        <code>{value?.code}</code>
      </pre>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const blank = value?.blank ?? true;
      return (
        <a
          href={value?.href}
          target={blank ? "_blank" : undefined}
          rel={blank ? "noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
};
