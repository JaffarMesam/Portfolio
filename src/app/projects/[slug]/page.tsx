import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Github,
  Tag,
  User,
} from "lucide-react";
import { sanityFetch } from "@/sanity/lib/fetch";
import { client } from "@/sanity/lib/client";
import {
  projectBySlugQuery,
  projectSlugsQuery,
} from "@/sanity/lib/queries";
import type { ProjectDetail, SiteSettings } from "@/sanity/lib/types";
import { imageUrl } from "@/sanity/lib/image";
import { siteSettingsQuery } from "@/sanity/lib/queries";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { portableComponents } from "@/components/PortableText";

export const revalidate = 60;

type Params = { slug: string };

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch<string[]>(projectSlugsQuery);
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
    const project = await sanityFetch<ProjectDetail | null>({
      query: projectBySlugQuery,
      params: { slug },
      tags: [`project:${slug}`],
    });
    if (!project) return { title: "Project not found" };
    return {
      title: project.seo?.metaTitle || project.title,
      description: project.seo?.metaDescription || project.summary,
    };
  } catch {
    return { title: "Project" };
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([
    sanityFetch<ProjectDetail | null>({
      query: projectBySlugQuery,
      params: { slug },
      tags: [`project:${slug}`],
    }),
    sanityFetch<SiteSettings | null>({
      query: siteSettingsQuery,
      tags: ["siteSettings"],
    }),
  ]);

  if (!project) notFound();

  const cover = project.coverImage ? imageUrl(project.coverImage) : null;

  return (
    <>
      <Navbar settings={settings ?? undefined} />
      <main className="pt-28">
        <article className="container-x">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>

          <header className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="chip inline-flex items-center gap-1">
                  <Tag className="h-3 w-3" /> {project.category}
                </span>
                {project.year ? (
                  <span className="chip inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {project.year}
                  </span>
                ) : null}
                {project.client ? (
                  <span className="chip inline-flex items-center gap-1">
                    <User className="h-3 w-3" /> {project.client}
                  </span>
                ) : null}
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
                {project.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    Visit site <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <Github className="h-4 w-4" /> Repository
                  </a>
                ) : null}
              </div>
            </div>

            {project.technologies && project.technologies.length > 0 ? (
              <aside className="card-surface p-5">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Tech Stack
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </aside>
            ) : null}
          </header>

          {cover ? (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border">
              <Image
                src={cover}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
          ) : null}

          {project.results && project.results.length > 0 ? (
            <section className="mt-10 grid gap-4 sm:grid-cols-3">
              {project.results.map((r, i) => (
                <div
                  key={i}
                  className="card-surface p-5 text-center hover:border-primary/40"
                >
                  <div className="font-display text-3xl font-bold text-primary">
                    {r.value}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {r.metric}
                  </div>
                </div>
              ))}
            </section>
          ) : null}

          <section className="mt-12 grid gap-12 lg:grid-cols-2">
            {project.challenge ? (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
                  The Challenge
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  {project.challenge}
                </p>
              </div>
            ) : null}
            {project.solution ? (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
                  The Solution
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  {project.solution}
                </p>
              </div>
            ) : null}
          </section>

          {project.caseStudy ? (
            <section className="prose-portable mt-12 max-w-3xl">
              <PortableText
                value={project.caseStudy}
                components={portableComponents}
              />
            </section>
          ) : null}

          {project.gallery && project.gallery.length > 0 ? (
            <section className="mt-16">
              <h2 className="font-display text-2xl font-bold">Gallery</h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.gallery.map((img, i) => {
                  const src = imageUrl(img);
                  if (!src) return null;
                  return (
                    <div
                      key={i}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border"
                    >
                      <Image
                        src={src}
                        alt={img.alt || `${project.title} screenshot ${i + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}

          <div className="my-16 flex items-center justify-between border-t border-border pt-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" /> All projects
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </main>
      <Footer settings={settings ?? undefined} />
    </>
  );
}
