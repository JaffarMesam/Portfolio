import Image from "next/image";
import { Briefcase, ExternalLink } from "lucide-react";
import type { Experience as ExperienceItem, Education } from "@/sanity/lib/types";
import { imageUrl } from "@/sanity/lib/image";
import { SectionHeader } from "./SectionHeader";

function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function Experience({
  experiences,
  education,
}: {
  experiences?: ExperienceItem[];
  education?: Education[];
}) {
  if ((!experiences || experiences.length === 0) && (!education || education.length === 0)) {
    return null;
  }

  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Experience"
          title="My professional journey"
          description="Roles I've held, companies I've helped grow, and what I learned along the way."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          {experiences && experiences.length > 0 ? (
            <div className="relative">
              <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent sm:left-6" />
              <ol className="space-y-8">
                {experiences.map((e) => (
                  <li key={e._id} className="relative pl-12 sm:pl-16">
                    <div className="absolute left-0 top-1 grid h-9 w-9 place-items-center rounded-full border border-border bg-card shadow-[0_0_0_4px_hsl(var(--background))] sm:h-12 sm:w-12">
                      {e.companyLogo ? (
                        <Image
                          src={imageUrl(e.companyLogo) || ""}
                          alt={e.company}
                          width={28}
                          height={28}
                          className="h-7 w-7 rounded object-cover"
                        />
                      ) : (
                        <Briefcase className="h-4 w-4 text-primary" />
                      )}
                    </div>

                    <div className="card-surface p-5 hover:border-primary/40">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-bold">
                            {e.role}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                            {e.companyUrl ? (
                              <a
                                href={e.companyUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-primary"
                              >
                                {e.company}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ) : (
                              <span className="font-medium text-foreground">
                                {e.company}
                              </span>
                            )}
                            {e.employmentType ? (
                              <span className="chip">{e.employmentType}</span>
                            ) : null}
                            {e.location ? <span>· {e.location}</span> : null}
                          </div>
                        </div>
                        <span className="rounded-full border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                          {formatDate(e.startDate)} —{" "}
                          {e.current ? "Present" : formatDate(e.endDate)}
                        </span>
                      </div>

                      {e.summary ? (
                        <p className="mt-3 text-sm text-muted-foreground">
                          {e.summary}
                        </p>
                      ) : null}

                      {e.achievements && e.achievements.length > 0 ? (
                        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                          {e.achievements.map((a, i) => (
                            <li key={i}>{a}</li>
                          ))}
                        </ul>
                      ) : null}

                      {e.technologies && e.technologies.length > 0 ? (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {e.technologies.map((t) => (
                            <span key={t} className="chip">
                              {t}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {education && education.length > 0 ? (
            <div>
              <h3 className="font-display text-lg font-bold uppercase tracking-wider text-muted-foreground">
                Education
              </h3>
              <div className="mt-4 space-y-3">
                {education.map((ed) => (
                  <div key={ed._id} className="card-surface p-5">
                    <h4 className="font-display text-base font-bold">
                      {ed.degree}
                    </h4>
                    <div className="mt-1 text-sm text-primary">{ed.school}</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {ed.field ? `${ed.field} · ` : ""}
                      {ed.startYear ?? ""}{" "}
                      {ed.endYear ? `– ${ed.endYear}` : ""}
                    </div>
                    {ed.description ? (
                      <p className="mt-3 text-sm text-muted-foreground">
                        {ed.description}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
