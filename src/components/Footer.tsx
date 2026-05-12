import Link from "next/link";
import { Heart } from "lucide-react";
import type { SiteSettings } from "@/sanity/lib/types";
import { SocialIcons } from "./SocialIcons";

export function Footer({ settings }: { settings?: SiteSettings }) {
  const year = new Date().getFullYear();
  const logo = settings?.logoText || settings?.name?.[0] || "P";
  return (
    <footer className="relative border-t border-border bg-card/40">
      <div className="container-x py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
                {logo.slice(0, 2)}
              </span>
              <span>{settings?.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              {settings?.tagline ||
                `${settings?.role ?? "Shopify Developer"} crafting beautiful, fast commerce experiences.`}
            </p>
            <div className="mt-5">
              <SocialIcons links={settings?.socialLinks} size="sm" />
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#about" className="hover:text-primary">About</a></li>
              <li><a href="#services" className="hover:text-primary">Services</a></li>
              <li><a href="#projects" className="hover:text-primary">Projects</a></li>
              <li><a href="#blog" className="hover:text-primary">Blog</a></li>
              <li><a href="#contact" className="hover:text-primary">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {settings?.email ? (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {settings.email}
                  </a>
                </li>
              ) : null}
              {settings?.phone ? (
                <li>
                  <a
                    href={`tel:${settings.phone}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {settings.phone}
                  </a>
                </li>
              ) : null}
              {settings?.location ? (
                <li className="text-muted-foreground">{settings.location}</li>
              ) : null}
              <li>
                <Link
                  href="/admin"
                  className="text-muted-foreground hover:text-primary"
                >
                  Studio (admin)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>
            © {year} {settings?.name || "Portfolio"}.{" "}
            {settings?.footerText || "All rights reserved."}
          </p>
          <p className="inline-flex items-center gap-1">
            Built with <Heart className="h-3 w-3 text-primary" /> using Next.js
            & Sanity
          </p>
        </div>
      </div>
    </footer>
  );
}
