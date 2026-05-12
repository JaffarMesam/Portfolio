import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { sanityFetch } from "@/sanity/lib/fetch";
import { client } from "@/sanity/lib/client";
import {
  postBySlugQuery,
  postSlugsQuery,
  siteSettingsQuery,
} from "@/sanity/lib/queries";
import type { PostDetail, SiteSettings } from "@/sanity/lib/types";
import { imageUrl } from "@/sanity/lib/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { portableComponents } from "@/components/PortableText";

export const revalidate = 60;

type Params = { slug: string };

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch<string[]>(postSlugsQuery);
    return (slugs || []).map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await sanityFetch<PostDetail | null>({
      query: postBySlugQuery,
      params: { slug },
      tags: [`post:${slug}`],
    });
    if (!post) return { title: "Post not found" };
    return {
      title: post.seo?.metaTitle || post.title,
      description: post.seo?.metaDescription || post.excerpt,
    };
  } catch {
    return { title: "Blog" };
  }
}

function formatDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([
    sanityFetch<PostDetail | null>({
      query: postBySlugQuery,
      params: { slug },
      tags: [`post:${slug}`],
    }),
    sanityFetch<SiteSettings | null>({
      query: siteSettingsQuery,
      tags: ["siteSettings"],
    }),
  ]);

  if (!post) notFound();
  const cover = post.coverImage ? imageUrl(post.coverImage) : null;

  return (
    <>
      <Navbar settings={settings ?? undefined} />
      <main className="pt-28">
        <article className="container-x">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to blog
          </Link>

          <header className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              {post.categories?.map((c) => (
                <span key={c.slug} className="chip">
                  {c.title}
                </span>
              ))}
              {post.publishedAt ? (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {formatDate(post.publishedAt)}
                </span>
              ) : null}
              {post.readingTime ? (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {post.readingTime} min read
                </span>
              ) : null}
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            {post.excerpt ? (
              <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                {post.excerpt}
              </p>
            ) : null}
          </header>

          {cover ? (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border">
              <Image
                src={cover}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
          ) : null}

          <div className="prose-portable mx-auto mt-12 max-w-3xl pb-20">
            {post.body ? (
              <PortableText
                value={post.body}
                components={portableComponents}
              />
            ) : (
              <p>This post doesn't have content yet.</p>
            )}
          </div>
        </article>
      </main>
      <Footer settings={settings ?? undefined} />
    </>
  );
}
