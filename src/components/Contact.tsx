"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import type { SiteSettings } from "@/sanity/lib/types";
import { SectionHeader } from "./SectionHeader";
import { SocialIcons } from "./SocialIcons";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string };

export function Contact({ settings }: { settings?: SiteSettings }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      subject: String(formData.get("subject") || ""),
      message: String(formData.get("message") || ""),
      website: String(formData.get("website") || ""),
    };

    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus({
          kind: "error",
          message: data.error || "Something went wrong. Please try again.",
        });
        return;
      }

      setStatus({ kind: "success" });
      form.reset();
    } catch {
      setStatus({
        kind: "error",
        message:
          "Could not reach the server. Check your internet connection and try again.",
      });
    }
  }

  if (!settings) return null;

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Contact"
          title={settings.contactHeadline || "Let's build something great"}
          description={
            settings.contactDescription ||
            "Got a Shopify store to launch, a theme to refine, or a headless build to architect? I'd love to hear about it."
          }
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
          <div className="card-surface relative overflow-hidden p-8">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
            <h3 className="font-display text-xl font-bold">Get in touch</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Send me a quick email or message — I usually reply within 24 hours.
            </p>

            <div className="mt-6 space-y-3">
              {settings.email ? (
                <a
                  href={`mailto:${settings.email}`}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-card/50 p-4 transition-all hover:border-primary/50 hover:bg-card"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                      Email
                    </span>
                    <span className="block truncate font-medium text-foreground">
                      {settings.email}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </a>
              ) : null}

              {settings.phone ? (
                <a
                  href={`tel:${settings.phone}`}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-card/50 p-4 transition-all hover:border-primary/50 hover:bg-card"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                      Phone
                    </span>
                    <span className="block truncate font-medium text-foreground">
                      {settings.phone}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </a>
              ) : null}

              {settings.location ? (
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card/50 p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                      Based in
                    </span>
                    <span className="block truncate font-medium text-foreground">
                      {settings.location}
                    </span>
                  </span>
                </div>
              ) : null}
            </div>

            <div className="mt-6">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Or find me on
              </div>
              <SocialIcons
                links={settings.socialLinks}
                size="sm"
                className="mt-3"
              />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="card-surface space-y-4 p-8"
          >
            <h3 className="font-display text-xl font-bold">Send a message</h3>
            <p className="text-sm text-muted-foreground">
              Tell me about your project and I'll get back to you with next
              steps.
            </p>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Your name"
                name="name"
                placeholder="Jane Doe"
                required
                disabled={status.kind === "sending"}
              />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="jane@brand.com"
                required
                disabled={status.kind === "sending"}
              />
            </div>
            <Field
              label="Subject"
              name="subject"
              placeholder="Shopify project"
              disabled={status.kind === "sending"}
            />
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                disabled={status.kind === "sending"}
                placeholder="Tell me about your goals, timeline, and budget…"
                className="w-full resize-none rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
              />
            </div>

            <button
              type="submit"
              disabled={status.kind === "sending"}
              className="btn-primary w-full"
            >
              {status.kind === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  Send message <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            {status.kind === "success" ? (
              <div
                role="status"
                className="flex items-start gap-2 rounded-xl border border-primary/40 bg-primary/10 p-3 text-sm text-foreground"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>
                  Thanks! Your message was sent. I'll get back to you within 24
                  hours.
                </span>
              </div>
            ) : null}

            {status.kind === "error" ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-foreground"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-400" />
                <span>{status.message}</span>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  disabled,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
      >
        {label}
        {required ? <span className="ml-0.5 text-primary">*</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
      />
    </div>
  );
}
