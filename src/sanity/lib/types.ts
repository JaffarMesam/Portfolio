import type { PortableTextBlock } from "next-sanity";

export interface SanityImage {
  _type?: "image";
  asset?: {
    _ref?: string;
    _id?: string;
    url?: string;
    metadata?: {
      lqip?: string;
      dimensions?: { width: number; height: number; aspectRatio: number };
    };
  };
  alt?: string;
  caption?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
}

export interface CtaButton {
  label?: string;
  href?: string;
}

export interface Stat {
  label?: string;
  value?: string;
}

export interface SiteSettings {
  name?: string;
  role?: string;
  yearsOfExperience?: number;
  tagline?: string;
  logoText?: string;
  availability?: string;
  location?: string;
  profileImage?: SanityImage;
  resumeUrl?: string;
  heroHeadline?: string;
  heroSubheadline?: string;
  heroRotatingWords?: string[];
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  stats?: Stat[];
  email?: string;
  phone?: string;
  contactHeadline?: string;
  contactDescription?: string;
  socialLinks?: SocialLink[];
  footerText?: string;
  seo?: Seo;
}

export interface Seo {
  metaTitle?: string;
  metaDescription?: string;
  openGraphImage?: SanityImage;
  keywords?: string[];
}

export interface About {
  headline?: string;
  subheadline?: string;
  shortBio?: string;
  bio?: PortableTextBlock[];
  image?: SanityImage;
  highlights?: { label?: string; value?: string }[];
  techStack?: string[];
}

export interface Skill {
  _id: string;
  name: string;
  category: string;
  proficiency?: number;
  icon?: string;
  description?: string;
  order?: number;
}

export interface Service {
  _id: string;
  title: string;
  shortDescription: string;
  description?: PortableTextBlock[];
  icon?: string;
  deliverables?: string[];
  startingPrice?: string;
  order?: number;
}

export interface Experience {
  _id: string;
  role: string;
  company: string;
  companyUrl?: string;
  companyLogo?: SanityImage;
  location?: string;
  employmentType?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  summary?: string;
  achievements?: string[];
  technologies?: string[];
}

export interface Education {
  _id: string;
  degree: string;
  school: string;
  field?: string;
  startYear?: number;
  endYear?: number;
  description?: string;
}

export interface ProjectListItem {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  client?: string;
  category: string;
  year?: number;
  featured?: boolean;
  coverImage?: SanityImage;
  technologies?: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ProjectDetail extends ProjectListItem {
  gallery?: SanityImage[];
  caseStudy?: PortableTextBlock[];
  challenge?: string;
  solution?: string;
  results?: { metric?: string; value?: string }[];
  publishedAt?: string;
  seo?: Seo;
}

export interface Testimonial {
  _id: string;
  name: string;
  role?: string;
  company?: string;
  avatar?: SanityImage;
  quote: string;
  rating?: number;
  featured?: boolean;
}

export interface PostListItem {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: SanityImage;
  publishedAt?: string;
  readingTime?: number;
  tags?: string[];
  categories?: { title: string; slug: string }[];
}

export interface PostDetail extends PostListItem {
  body?: PortableTextBlock[];
  seo?: Seo;
}

export interface HomePageData {
  settings?: SiteSettings;
  about?: About;
  skills?: Skill[];
  services?: Service[];
  experiences?: Experience[];
  education?: Education[];
  projects?: ProjectListItem[];
  testimonials?: Testimonial[];
  posts?: PostListItem[];
}
