import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { PostListItem } from "@/sanity/lib/types";
import { imageUrl } from "@/sanity/lib/image";
import { SectionHeader } from "./SectionHeader";

function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function Blog({ posts }: { posts?: PostListItem[] }) {
  if (!posts || posts.length === 0) return null;
  return (
    <section id="blog" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Writing"
          title="From the blog"
          description="Notes on Shopify, Sanity, Next.js, and building better commerce stacks."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => {
            const cover = p.coverImage ? imageUrl(p.coverImage) : null;
            return (
              <article
                key={p._id}
                className="card-surface group overflow-hidden hover:-translate-y-1 hover:border-primary/40"
              >
                <Link
                  href={`/blog/${p.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden"
                >
                  {cover ? (
                    <Image
                      src={cover}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 text-3xl">
                      ✍️
                    </div>
                  )}
                </Link>
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    {p.categories?.slice(0, 1).map((c) => (
                      <span key={c.slug} className="chip">
                        {c.title}
                      </span>
                    ))}
                    <span>{formatDate(p.publishedAt)}</span>
                    {p.readingTime ? (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {p.readingTime} min
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 line-clamp-2 font-display text-lg font-bold leading-snug">
                    <Link
                      href={`/blog/${p.slug}`}
                      className="transition-colors hover:text-primary"
                    >
                      {p.title}
                    </Link>
                  </h3>
                  {p.excerpt ? (
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {p.excerpt}
                    </p>
                  ) : null}
                  <Link
                    href={`/blog/${p.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary"
                  >
                    Read article <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
