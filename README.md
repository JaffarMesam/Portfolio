# Portfolio — Next.js 15 + Sanity v3

A professional, fully content-managed portfolio for a **Shopify Developer** built with **Next.js 15 (App Router)**, **Sanity Studio v3**, **TypeScript**, and **Tailwind CSS**.

- Public site: [http://localhost:3000](http://localhost:3000)
- Sanity Studio (admin): [http://localhost:3000/admin](http://localhost:3000/admin)

Everything visible on the homepage — hero, about, skills, services, experience, education, projects, testimonials, blog posts, social links, contact info — is editable from the embedded Studio.

---

## ✨ Features

- **Single app, two surfaces** — the Next.js site and the Sanity Studio share one repo, one dev server, one URL origin.
- **Beautiful, modern UI** — dark theme, gradient accents, glassmorphism, micro-animations, fully responsive.
- **Filterable Skills** & **Projects** with category pills.
- **Animated Hero** with rotating words and floating badges.
- **Experience timeline** + **education** cards.
- **Project case study pages** (`/projects/[slug]`) with cover, gallery, challenge / solution / results metrics and rich Portable Text body.
- **Blog** with detail pages (`/blog/[slug]`) and categories.
- **Testimonials** with star ratings.
- **Contact section** with email links + native form.
- **SEO**: per-page metadata sourced from Sanity, OpenGraph, sitemaps-ready.
- **Incremental Static Regeneration** (ISR) — content edits in Sanity show up automatically.

---

## 🧱 Tech Stack

| Layer        | Technology                                  |
| ------------ | ------------------------------------------- |
| Framework    | Next.js 15 (App Router, React 19, TS)       |
| Styling      | Tailwind CSS, custom CSS variables          |
| CMS          | Sanity Studio v3 (embedded at `/admin`)     |
| Data fetch   | `next-sanity`, GROQ, ISR with tag revalidate|
| Images       | `@sanity/image-url` + `next/image`          |
| Rich text    | `@portabletext/react`                       |
| Icons        | `lucide-react`                              |

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

> Already running? Just wait for it to finish.

### 2. Create a Sanity project (free)

1. Go to [https://www.sanity.io/manage](https://www.sanity.io/manage) and sign in (free).
2. Click **Create new project** — pick any name (e.g. _Portfolio_).
3. Choose **Production** as the default dataset.
4. After it's created, open the project and copy:
   - **Project ID** (top of the page)
   - **Dataset name** (usually `production`)

### 3. Configure environment variables

Open `.env.local` in the project root and replace the placeholders:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID="your_real_project_id"
NEXT_PUBLIC_SANITY_DATASET="production"
NEXT_PUBLIC_SANITY_API_VERSION="2024-10-01"

# Optional, only needed for draft previews
SANITY_API_READ_TOKEN=""
```

### 4. Allow the Studio to talk to Sanity (CORS)

Still on [https://www.sanity.io/manage](https://www.sanity.io/manage) → your project → **API** → **CORS origins** → **Add CORS origin**:

- **Origin**: `http://localhost:3000`
- **Allow credentials**: ✅ checked

(When you deploy, also add your production URL the same way.)

### 5. Run the app

```bash
npm run dev
```

- Public site → [http://localhost:3000](http://localhost:3000)
- Studio  → [http://localhost:3000/admin](http://localhost:3000/admin) (sign in with the same Sanity account)

---

## 🧭 Adding content (first 10 minutes)

Open `http://localhost:3000/admin` and fill these documents in order. Save / Publish each one as you go and the homepage will update.

### 1. **Site Settings** (singleton — fill this first)
- **Full name**, **Role** (e.g. _Shopify Developer_), **Years of experience** (`6`), **Tagline**.
- **Logo text** (initials, 1–2 chars), **Availability** (e.g. _Available for freelance_), **Location**.
- **Profile image** (used in hero & about).
- **Resume / CV** (upload PDF — appears as a Download CV button).
- **Hero**: headline, sub-headline, rotating words (`Shopify`, `Sanity`, `Next.js`, `Headless`), primary & secondary CTAs, hero stats (e.g. _50+ Projects_, _6+ Years_, _30+ Brands_).
- **Contact**: email, phone, contact headline & description.
- **Social Links**: add GitHub, LinkedIn, Twitter, etc.
- **Footer text**, **SEO** defaults.

### 2. **About**
- Headline & subheadline.
- Short bio (1–2 sentences shown big).
- Full bio (rich text).
- About image (optional — falls back to profile image).
- Highlights (e.g. _Projects 50+_, _Brands 30+_, _Clients 25+_).
- Tech stack tags.

### 3. **Skills** — create one document per skill
Each has: name, category (Shopify / Frontend / Backend / CMS / Languages / Tools / Design / Other), proficiency 0–100, icon (emoji or lucide name), short description, display order.

### 4. **Services** — services you offer
Title, short description, detailed description (rich text), icon, deliverables (list), starting price, order.

### 5. **Experience** — one per role
Role, company (+ URL + logo), location, employment type, start/end dates (toggle _Currently working here_), summary, achievements list, technologies tags.

### 6. **Education** — degrees / certifications
Degree, school, field, start/end years, description.

### 7. **Projects** — your portfolio
Title, slug (auto), summary, client, category, year, **Featured** toggle, cover image, gallery, tech stack tags, live URL, repo URL.
**Case Study** group: challenge, solution, results (label + value), full rich-text case study.

### 8. **Testimonials**
Name, role, company, avatar, quote, rating (1–5), optional related project, featured toggle.

### 9. **Blog Posts** (optional but powerful)
Title, slug, excerpt, cover image, categories, tags, published date, reading time, body (rich text), SEO.

---

## 📁 Project Structure

```
.
├── sanity.config.ts          # Studio config (mounts at /admin)
├── sanity.cli.ts             # Sanity CLI config (optional deploys)
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── .env.local                # ← your Sanity credentials
├── src
│   ├── app
│   │   ├── layout.tsx        # Root layout, fonts, metadata
│   │   ├── page.tsx          # Homepage (all sections)
│   │   ├── globals.css       # Tailwind + design tokens
│   │   ├── not-found.tsx
│   │   ├── admin
│   │   │   ├── layout.tsx
│   │   │   └── [[...tool]]/page.tsx   # Studio mount point
│   │   ├── projects/[slug]/page.tsx   # Project detail + case study
│   │   └── blog/[slug]/page.tsx       # Blog post detail
│   ├── components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Services.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Blog.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── SocialIcons.tsx
│   │   ├── SectionHeader.tsx
│   │   └── PortableText.tsx
│   └── sanity
│       ├── env.ts
│       ├── structure.ts                 # Custom Studio sidebar
│       ├── lib
│       │   ├── client.ts                # Sanity client
│       │   ├── fetch.ts                 # ISR-aware server fetch
│       │   ├── image.ts                 # Image URL builder
│       │   ├── queries.ts               # All GROQ queries
│       │   └── types.ts                 # TS types for queries
│       └── schemas
│           ├── index.ts
│           ├── blockContent.ts
│           ├── siteSettings.ts          # Singleton
│           ├── about.ts                 # Singleton
│           ├── skill.ts
│           ├── service.ts
│           ├── experience.ts
│           ├── education.ts
│           ├── project.ts
│           ├── testimonial.ts
│           ├── post.ts                  # Blog
│           ├── category.ts
│           └── objects
│               ├── socialLink.ts
│               └── seo.ts
```

---

## 🛠 Useful Scripts

```bash
npm run dev      # Start Next.js + embedded Studio on :3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

---

## ☁️ Deploying

**Recommended:** [Vercel](https://vercel.com) — connect the repo and add the same env vars from `.env.local` in **Project Settings → Environment Variables**.

After deploy, go back to [https://www.sanity.io/manage](https://www.sanity.io/manage) → API → CORS and add your production URL (e.g. `https://your-portfolio.vercel.app`) with **Allow credentials** checked.

The Studio will automatically be available at `https://your-portfolio.vercel.app/admin`.

---

## 🧪 Customizing

- **Colors / theme** — edit the CSS variables in `src/app/globals.css` (`--primary`, `--accent`, etc.) and Tailwind tokens in `tailwind.config.ts`.
- **Fonts** — swap the Google Fonts `<link>` in `src/app/layout.tsx` and update the CSS variables.
- **New sections** — add a schema in `src/sanity/schemas/`, register it in `src/sanity/schemas/index.ts`, add a query in `queries.ts`, build the component, and import it in `src/app/page.tsx`.
- **Contact form provider** — the form currently uses a `mailto:` action. To wire a real endpoint (Resend, Formspree, Web3Forms, etc.), update `src/components/Contact.tsx`.

---

## ❓ Troubleshooting

- **"Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID"** — you haven't set `.env.local`. Fix it and restart `npm run dev`.
- **Studio loads but data doesn't appear on the homepage** — make sure each document is **Published** (not just saved as a draft).
- **CORS error in the Studio** — add `http://localhost:3000` (with credentials) to your project's CORS origins on sanity.io/manage.
- **Images not loading** — verify `cdn.sanity.io` is in `next.config.ts` → `images.remotePatterns` (it already is by default).

---

Built with ❤️ using Next.js & Sanity.
