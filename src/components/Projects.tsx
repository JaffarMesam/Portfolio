"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import type { ProjectListItem } from "@/sanity/lib/types";
import { imageUrl } from "@/sanity/lib/image";
import { SectionHeader } from "./SectionHeader";

const CATEGORY_LABELS: Record<string, string> = {
  shopify: "Shopify Store",
  "shopify-theme": "Shopify Theme",
  "shopify-app": "Shopify App",
  headless: "Headless Commerce",
  nextjs: "Next.js",
  sanity: "Sanity / CMS",
  landing: "Landing Page",
  other: "Other",
};

export function Projects({ projects }: { projects?: ProjectListItem[] }) {
  const [active, setActive] = useState<string>("all");

  const categories = useMemo(() => {
    if (!projects) return [];
    return Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    );
  }, [projects]);

  if (!projects || projects.length === 0) return null;

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Selected Work"
          title="Recent projects"
          description="A handful of stores, themes and apps I've recently shipped. Click any card for the full case study."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <FilterPill
            label="All"
            active={active === "all"}
            onClick={() => setActive("all")}
          />
          {categories.map((c) => (
            <FilterPill
              key={c}
              label={CATEGORY_LABELS[c] || c}
              active={active === c}
              onClick={() => setActive(c)}
            />
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p._id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FilterPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-all ${
        active
          ? "border-primary bg-primary/10 text-primary"
          : "border-border bg-card/50 text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}

function ProjectCard({ project }: { project: ProjectListItem }) {
  const cover = project.coverImage ? imageUrl(project.coverImage) : null;
  return (
    <article className="card-surface group overflow-hidden hover:-translate-y-1 hover:border-primary/40">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
      >
        {cover ? (
          <Image
            src={cover}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20 text-3xl">
            🛍️
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur">
          {CATEGORY_LABELS[project.category] || project.category}
        </span>
        {project.featured ? (
          <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
            Featured
          </span>
        ) : null}
      </Link>

      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-bold leading-tight">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-primary"
            >
              {project.title}
            </Link>
          </h3>
          {project.year ? (
            <span className="font-mono text-xs text-muted-foreground">
              {project.year}
            </span>
          ) : null}
        </div>

        {project.client ? (
          <div className="mt-1 text-xs text-muted-foreground">
            for {project.client}
          </div>
        ) : null}

        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
          {project.summary}
        </p>

        {project.technologies && project.technologies.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
            {project.technologies.length > 4 ? (
              <span className="chip">+{project.technologies.length - 4}</span>
            ) : null}
          </div>
        ) : null}

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-transform hover:translate-x-0.5"
          >
            View case study <ArrowUpRight className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-1">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Repo"
                className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Live"
                className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
