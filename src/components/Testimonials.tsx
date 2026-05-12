import Image from "next/image";
import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/sanity/lib/types";
import { imageUrl } from "@/sanity/lib/image";
import { SectionHeader } from "./SectionHeader";

export function Testimonials({
  testimonials,
}: {
  testimonials?: Testimonial[];
}) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="section bg-gradient-to-b from-background via-muted/10 to-background"
    >
      <div className="container-x">
        <SectionHeader
          eyebrow="Testimonials"
          title="What clients say"
          description="Honest words from founders and teams I've collaborated with."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => {
            const avatar = t.avatar ? imageUrl(t.avatar) : null;
            const stars = Math.max(0, Math.min(5, t.rating ?? 5));
            return (
              <figure
                key={t._id}
                className="card-surface relative flex h-full flex-col gap-4 p-6 hover:border-primary/40"
              >
                <Quote className="absolute right-5 top-5 h-8 w-8 text-primary/20" />
                <div className="flex items-center gap-1 text-primary">
                  {Array.from({ length: stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full border border-border bg-muted">
                    {avatar ? (
                      <Image
                        src={avatar}
                        alt={t.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center text-sm font-bold text-foreground">
                        {t.name?.[0]}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-bold">
                      {t.name}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {[t.role, t.company].filter(Boolean).join(" · ")}
                    </div>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
