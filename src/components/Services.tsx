import { Check, ArrowUpRight } from "lucide-react";
import type { Service } from "@/sanity/lib/types";
import { SectionHeader } from "./SectionHeader";

export function Services({ services }: { services?: Service[] }) {
  if (!services || services.length === 0) return null;

  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Services"
          title="What I can build for you"
          description="From bespoke Shopify themes to full headless storefronts — end-to-end services tailored to growth-stage brands."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <article
              key={service._id}
              className="card-surface group relative overflow-hidden p-6 hover:border-primary/50 hover:-translate-y-1"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="flex items-start justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-2xl">
                  {service.icon || "⚡"}
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  0{i + 1}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {service.shortDescription}
              </p>

              {service.deliverables && service.deliverables.length > 0 ? (
                <ul className="mt-5 space-y-2">
                  {service.deliverables.slice(0, 5).map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                {service.startingPrice ? (
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      Starting at
                    </div>
                    <div className="font-display text-lg font-bold text-foreground">
                      {service.startingPrice}
                    </div>
                  </div>
                ) : (
                  <span className="text-xs text-muted-foreground">
                    Custom quote
                  </span>
                )}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-transform hover:translate-x-0.5"
                >
                  Get a quote <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
