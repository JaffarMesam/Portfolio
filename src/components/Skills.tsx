"use client";

import { useState } from "react";
import type { Skill } from "@/sanity/lib/types";
import { SectionHeader } from "./SectionHeader";

const CATEGORY_LABELS: Record<string, string> = {
  shopify: "Shopify",
  frontend: "Frontend",
  backend: "Backend",
  cms: "CMS",
  languages: "Languages",
  tools: "Tools & DevOps",
  design: "Design",
  other: "Other",
};

export function Skills({ skills }: { skills?: Skill[] }) {
  const [active, setActive] = useState<string>("all");

  if (!skills || skills.length === 0) return null;

  const categories = Array.from(
    new Set(skills.map((s) => s.category).filter(Boolean))
  );

  const filtered =
    active === "all" ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="section bg-gradient-to-b from-background via-background to-muted/20">
      <div className="container-x">
        <SectionHeader
          eyebrow="Skills"
          title="My technical toolbox"
          description="Tools and technologies I use daily to build robust commerce experiences."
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

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((skill) => (
            <SkillCard key={skill._id} skill={skill} />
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

function SkillCard({ skill }: { skill: Skill }) {
  const proficiency = Math.max(0, Math.min(100, skill.proficiency ?? 85));
  return (
    <div className="card-surface group p-5 hover:-translate-y-0.5 hover:border-primary/40">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 text-lg">
          {skill.icon || "⚡"}
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-display text-base font-semibold leading-tight">
            {skill.name}
          </div>
          <div className="text-xs text-muted-foreground">
            {CATEGORY_LABELS[skill.category] || skill.category}
          </div>
        </div>
        <div className="font-mono text-sm font-bold text-primary">
          {proficiency}%
        </div>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700 group-hover:opacity-100"
          style={{ width: `${proficiency}%` }}
        />
      </div>
      {skill.description ? (
        <p className="mt-3 text-xs text-muted-foreground">{skill.description}</p>
      ) : null}
    </div>
  );
}
