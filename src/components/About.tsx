import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { imageUrl } from "@/sanity/lib/image";
import type { About as AboutData, SiteSettings } from "@/sanity/lib/types";
import { SectionHeader } from "./SectionHeader";
import { portableComponents } from "./PortableText";

export function About({
  data,
  settings,
}: {
  data?: AboutData;
  settings?: SiteSettings;
}) {
  if (!data && !settings) return null;
  const img = data?.image
    ? imageUrl(data.image)
    : settings?.profileImage
      ? imageUrl(settings.profileImage)
      : null;

  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="About"
          title={data?.headline || "A little about me"}
          description={data?.subheadline || data?.shortBio || undefined}
        />

        <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/10 blur-2xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border glow-ring">
              {img ? (
                <Image
                  src={img}
                  alt={settings?.name || "About"}
                  fill
                  sizes="(max-width: 1024px) 80vw, 480px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-card text-muted-foreground">
                  Add a photo in Sanity
                </div>
              )}
            </div>
            {data?.highlights && data.highlights.length > 0 ? (
              <div className="absolute -bottom-6 left-1/2 grid w-[88%] -translate-x-1/2 grid-cols-2 gap-3 sm:w-[80%]">
                {data.highlights.slice(0, 2).map((h, i) => (
                  <div
                    key={i}
                    className="card-surface px-4 py-3 text-center shadow-xl"
                  >
                    <div className="font-display text-xl font-bold text-foreground">
                      {h.value}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {h.label}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            {data?.shortBio ? (
              <p className="text-lg leading-relaxed text-muted-foreground">
                {data.shortBio}
              </p>
            ) : null}

            {data?.bio ? (
              <div className="prose-portable mt-4">
                <PortableText
                  value={data.bio}
                  components={portableComponents}
                />
              </div>
            ) : (
              <p className="mt-4 text-muted-foreground">
                Add your full bio in the Sanity Studio under About.
              </p>
            )}

            {data?.techStack && data.techStack.length > 0 ? (
              <div className="mt-8">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Tech I work with
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {data.techStack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {data?.highlights && data.highlights.length > 2 ? (
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {data.highlights.slice(2).map((h, i) => (
                  <div
                    key={i}
                    className="card-surface p-4 text-center hover:border-primary/40"
                  >
                    <div className="font-display text-2xl font-bold text-foreground">
                      {h.value}
                    </div>
                    <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                      {h.label}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
