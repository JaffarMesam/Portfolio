import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  Dribbble,
  Globe,
  Mail,
  ShoppingBag,
  Briefcase,
} from "lucide-react";
import type { SocialLink } from "@/sanity/lib/types";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
  dribbble: Dribbble,
  behance: Briefcase,
  website: Globe,
  email: Mail,
  upwork: Briefcase,
  fiverr: Briefcase,
  shopify: ShoppingBag,
};

export function SocialIcons({
  links,
  size = "md",
  className = "",
}: {
  links?: SocialLink[];
  size?: "sm" | "md";
  className?: string;
}) {
  if (!links || links.length === 0) return null;
  const sizeClasses =
    size === "sm" ? "h-9 w-9 [&_svg]:h-4 [&_svg]:w-4" : "h-11 w-11 [&_svg]:h-5 [&_svg]:w-5";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {links.map((s) => {
        const Icon = ICONS[s.platform] ?? Globe;
        const href =
          s.platform === "email" && !s.url.startsWith("mailto:")
            ? `mailto:${s.url}`
            : s.url;
        return (
          <a
            key={`${s.platform}-${s.url}`}
            href={href}
            target={s.platform === "email" ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={s.label || s.platform}
            title={s.label || s.platform}
            className={`grid place-items-center rounded-full border border-border bg-card/60 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary ${sizeClasses}`}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
