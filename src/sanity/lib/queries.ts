import { groq } from "next-sanity";

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  name,
  role,
  yearsOfExperience,
  tagline,
  logoText,
  availability,
  location,
  "profileImage": profileImage{..., asset->},
  "resumeUrl": resume.asset->url,
  heroHeadline,
  heroSubheadline,
  heroRotatingWords,
  primaryCta,
  secondaryCta,
  stats,
  email,
  phone,
  contactHeadline,
  contactDescription,
  socialLinks,
  footerText,
  seo
}`;

export const aboutQuery = groq`*[_type == "about"][0]{
  headline,
  subheadline,
  shortBio,
  bio,
  "image": image{..., asset->},
  highlights,
  techStack
}`;

export const skillsQuery = groq`*[_type == "skill"] | order(order asc, name asc){
  _id,
  name,
  category,
  proficiency,
  icon,
  description,
  order
}`;

export const servicesQuery = groq`*[_type == "service"] | order(order asc){
  _id,
  title,
  shortDescription,
  description,
  icon,
  deliverables,
  startingPrice,
  order
}`;

export const experienceQuery = groq`*[_type == "experience"] | order(current desc, startDate desc){
  _id,
  role,
  company,
  companyUrl,
  "companyLogo": companyLogo{..., asset->},
  location,
  employmentType,
  startDate,
  endDate,
  current,
  summary,
  achievements,
  technologies
}`;

export const educationQuery = groq`*[_type == "education"] | order(endYear desc){
  _id,
  degree,
  school,
  field,
  startYear,
  endYear,
  description
}`;

export const projectsQuery = groq`*[_type == "project"] | order(featured desc, order asc, publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  summary,
  client,
  category,
  year,
  featured,
  "coverImage": coverImage{..., asset->},
  technologies,
  liveUrl,
  repoUrl
}`;

export const featuredProjectsQuery = groq`*[_type == "project" && featured == true] | order(order asc, publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  summary,
  client,
  category,
  year,
  "coverImage": coverImage{..., asset->},
  technologies,
  liveUrl,
  repoUrl
}`;

export const projectBySlugQuery = groq`*[_type == "project" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  summary,
  client,
  category,
  year,
  "coverImage": coverImage{..., asset->},
  "gallery": gallery[]{..., asset->},
  technologies,
  liveUrl,
  repoUrl,
  caseStudy,
  challenge,
  solution,
  results,
  publishedAt,
  seo
}`;

export const projectSlugsQuery = groq`*[_type == "project" && defined(slug.current)][].slug.current`;

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(featured desc, order asc){
  _id,
  name,
  role,
  company,
  "avatar": avatar{..., asset->},
  quote,
  rating,
  featured
}`;

export const postsQuery = groq`*[_type == "post"] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  excerpt,
  "coverImage": coverImage{..., asset->},
  publishedAt,
  readingTime,
  tags,
  "categories": categories[]->{title, "slug": slug.current}
}`;

export const featuredPostsQuery = groq`*[_type == "post"] | order(publishedAt desc)[0...3]{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  "coverImage": coverImage{..., asset->},
  publishedAt,
  readingTime,
  "categories": categories[]->{title, "slug": slug.current}
}`;

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  "coverImage": coverImage{..., asset->},
  publishedAt,
  readingTime,
  tags,
  "categories": categories[]->{title, "slug": slug.current},
  body,
  seo
}`;

export const postSlugsQuery = groq`*[_type == "post" && defined(slug.current)][].slug.current`;

export const homePageQuery = groq`{
  "settings": *[_type == "siteSettings"][0]{
    name, role, yearsOfExperience, tagline, logoText, availability, location,
    "profileImage": profileImage{..., asset->},
    "resumeUrl": resume.asset->url,
    heroHeadline, heroSubheadline, heroRotatingWords,
    primaryCta, secondaryCta, stats,
    email, phone, contactHeadline, contactDescription,
    socialLinks, footerText, seo
  },
  "about": *[_type == "about"][0]{
    headline, subheadline, shortBio, bio,
    "image": image{..., asset->},
    highlights, techStack
  },
  "skills": *[_type == "skill"] | order(order asc, name asc){
    _id, name, category, proficiency, icon, description
  },
  "services": *[_type == "service"] | order(order asc){
    _id, title, shortDescription, icon, deliverables, startingPrice
  },
  "experiences": *[_type == "experience"] | order(current desc, startDate desc){
    _id, role, company, companyUrl,
    "companyLogo": companyLogo{..., asset->},
    location, employmentType, startDate, endDate, current,
    summary, achievements, technologies
  },
  "education": *[_type == "education"] | order(endYear desc){
    _id, degree, school, field, startYear, endYear, description
  },
  "projects": *[_type == "project"] | order(featured desc, order asc, publishedAt desc){
    _id, title, "slug": slug.current, summary, client, category, year, featured,
    "coverImage": coverImage{..., asset->},
    technologies, liveUrl, repoUrl
  },
  "testimonials": *[_type == "testimonial"] | order(featured desc, order asc){
    _id, name, role, company,
    "avatar": avatar{..., asset->},
    quote, rating
  },
  "posts": *[_type == "post"] | order(publishedAt desc)[0...3]{
    _id, title, "slug": slug.current, excerpt,
    "coverImage": coverImage{..., asset->},
    publishedAt, readingTime,
    "categories": categories[]->{title, "slug": slug.current}
  }
}`;
