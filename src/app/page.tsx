import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/fetch";
import { homePageQuery } from "@/sanity/lib/queries";
import type { HomePageData } from "@/sanity/lib/types";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Services } from "@/components/Services";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Blog } from "@/components/Blog";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await sanityFetch<HomePageData>({
      query: homePageQuery,
      tags: ["siteSettings", "about"],
    });
    const s = data?.settings;
    const title = s?.seo?.metaTitle || `${s?.name ?? "Portfolio"} — ${s?.role ?? ""}`;
    const description =
      s?.seo?.metaDescription ||
      s?.tagline ||
      s?.heroSubheadline ||
      "Shopify developer portfolio";
    return {
      title,
      description,
      keywords: s?.seo?.keywords,
      openGraph: {
        title,
        description,
        type: "website",
      },
    };
  } catch {
    return { title: "Portfolio" };
  }
}

export default async function HomePage() {
  let data: HomePageData = {};
  try {
    data = await sanityFetch<HomePageData>({
      query: homePageQuery,
      tags: [
        "siteSettings",
        "about",
        "skill",
        "service",
        "experience",
        "education",
        "project",
        "testimonial",
        "post",
      ],
    });
  } catch (error) {
    return <EnvErrorPage error={(error as Error).message} />;
  }

  return (
    <>
      <Navbar settings={data.settings} />
      <main>
        <Hero settings={data.settings} />
        <About data={data.about} settings={data.settings} />
        <Skills skills={data.skills} />
        <Services services={data.services} />
        <Experience
          experiences={data.experiences}
          education={data.education}
        />
        <Projects projects={data.projects} />
        <Testimonials testimonials={data.testimonials} />
        <Blog posts={data.posts} />
        <Contact settings={data.settings} />
      </main>
      <Footer settings={data.settings} />
    </>
  );
}

function EnvErrorPage({ error }: { error: string }) {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="card-surface max-w-xl p-8 text-center">
        <h1 className="font-display text-2xl font-bold">
          Connect your Sanity project
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Set <code className="rounded bg-muted px-1.5 py-0.5">NEXT_PUBLIC_SANITY_PROJECT_ID</code>{" "}
          and <code className="rounded bg-muted px-1.5 py-0.5">NEXT_PUBLIC_SANITY_DATASET</code>{" "}
          in your <code className="rounded bg-muted px-1.5 py-0.5">.env.local</code> file, then restart{" "}
          <code>npm run dev</code>.
        </p>
        <p className="mt-4 text-xs text-muted-foreground/80">
          See the README for full setup instructions.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-background/60 p-3 text-left font-mono text-xs text-muted-foreground">
          {error}
        </pre>
      </div>
    </main>
  );
}
