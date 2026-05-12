"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Download, Sparkles, MapPin } from "lucide-react";
import { imageUrl } from "@/sanity/lib/image";
import type { SiteSettings } from "@/sanity/lib/types";
import { SocialIcons } from "./SocialIcons";

export function Hero({ settings }: { settings?: SiteSettings }) {
  const rotating =
    settings?.heroRotatingWords?.length
      ? settings.heroRotatingWords
      : ["Shopify", "Sanity", "Next.js", "Headless"];

  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % rotating.length), 2200);
    return () => clearInterval(id);
  }, [rotating.length]);

  const profile = settings?.profileImage ? imageUrl(settings.profileImage) : null;
  const name = settings?.name ?? "Your Name";
  const role = settings?.role ?? "Shopify Developer";
  const headline =
    settings?.heroHeadline ??
    "Crafting fast, conversion-focused commerce experiences.";
  const sub =
    settings?.heroSubheadline ??
    "I help brands launch beautiful Shopify stores and headless storefronts powered by Next.js and Sanity.";

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <BackgroundFx />
      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="animate-fade-up">
            {settings?.availability ? (
              <span className="section-eyebrow mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                </span>
                {settings.availability}
              </span>
            ) : null}

            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Hi, I'm <span className="gradient-text">{name}</span>
              <br />
              <span className="text-foreground">a </span>
              <span className="gradient-text">{role}</span>
            </h1>

            <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-xl text-muted-foreground sm:text-2xl">
              <span>I build with</span>
              <span
                key={rotating[index]}
                className="inline-flex animate-fade-up font-bold text-primary"
              >
                {rotating[index]}
              </span>
            </p>

            <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
              {sub}
            </p>

            <div className="mt-3 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{headline}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={settings?.primaryCta?.href || "#contact"}
                className="btn-primary"
              >
                {settings?.primaryCta?.label || "Let's work together"}
                <ArrowRight className="h-4 w-4" />
              </a>
              {settings?.resumeUrl ? (
                <a
                  href={settings.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <Download className="h-4 w-4" /> Download CV
                </a>
              ) : settings?.secondaryCta?.href ? (
                <a
                  href={settings.secondaryCta.href}
                  className="btn-secondary"
                >
                  {settings.secondaryCta.label}
                </a>
              ) : null}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              {settings?.location ? (
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> {settings.location}
                </span>
              ) : null}
              <SocialIcons links={settings?.socialLinks} size="sm" />
            </div>

            {settings?.stats && settings.stats.length > 0 ? (
              <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">
                {settings.stats.slice(0, 3).map((s, i) => (
                  <div
                    key={i}
                    className="card-surface p-4 text-center hover:border-primary/40"
                  >
                    <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                      {s.value}
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="relative mx-auto w-full max-w-md animate-fade-in lg:max-w-none">
            <div className="relative aspect-square">
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-primary/30 via-accent/20 to-transparent blur-3xl" />
              <div className="absolute inset-0 rounded-[40%_60%_60%_40%/40%_40%_60%_60%] border border-border bg-card/60 animate-blob" />
              <div className="absolute inset-2 overflow-hidden rounded-[40%_60%_60%_40%/40%_40%_60%_60%] glow-ring">
                {profile ? (
                  <Image
                    src={profile}
                    alt={name}
                    fill
                    sizes="(max-width: 1024px) 80vw, 480px"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20 text-7xl font-display font-bold text-foreground">
                    {name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                )}
              </div>

              <FloatingBadge
                className="absolute -left-2 top-10 sm:-left-6"
                title={`${settings?.yearsOfExperience ?? "6"}+ Years`}
                subtitle="Experience"
              />
              <FloatingBadge
                className="absolute -right-2 bottom-12 sm:-right-6"
                title="Shopify"
                subtitle="Expert"
                icon={<Sparkles className="h-4 w-4" />}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingBadge({
  title,
  subtitle,
  icon,
  className = "",
}: {
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`card-surface flex items-center gap-3 px-3 py-2 shadow-2xl animate-float ${className}`}
    >
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground">
        {icon || <Sparkles className="h-4 w-4" />}
      </div>
      <div>
        <div className="font-display text-sm font-bold leading-none">{title}</div>
        <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
          {subtitle}
        </div>
      </div>
    </div>
  );
}

function BackgroundFx() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern bg-[size:48px_48px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-20 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[300px] w-[400px] rounded-full bg-accent/10 blur-3xl" />
    </>
  );
}
