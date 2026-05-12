import { defineType, defineField } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "case", title: "Case Study" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "main",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "main",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Short summary",
      type: "text",
      rows: 3,
      group: "main",
      validation: (Rule) => Rule.required().max(220),
    }),
    defineField({
      name: "client",
      title: "Client / Brand",
      type: "string",
      group: "main",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "main",
      options: {
        list: [
          { title: "Shopify Store", value: "shopify" },
          { title: "Shopify Theme", value: "shopify-theme" },
          { title: "Shopify App", value: "shopify-app" },
          { title: "Headless Commerce", value: "headless" },
          { title: "Next.js Web App", value: "nextjs" },
          { title: "Sanity / CMS", value: "sanity" },
          { title: "Landing Page", value: "landing" },
          { title: "Other", value: "other" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      group: "main",
    }),
    defineField({
      name: "featured",
      title: "Featured project",
      type: "boolean",
      group: "main",
      initialValue: false,
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      group: "main",
      fields: [{ name: "alt", title: "Alt text", type: "string" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      group: "main",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            { name: "alt", title: "Alt text", type: "string" },
            { name: "caption", title: "Caption", type: "string" },
          ],
        },
      ],
    }),
    defineField({
      name: "technologies",
      title: "Tech Stack",
      type: "array",
      group: "main",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "liveUrl",
      title: "Live URL",
      type: "url",
      group: "main",
    }),
    defineField({
      name: "repoUrl",
      title: "Repository URL",
      type: "url",
      group: "main",
    }),
    defineField({
      name: "caseStudy",
      title: "Case study (full content)",
      type: "blockContent",
      group: "case",
    }),
    defineField({
      name: "challenge",
      title: "The challenge",
      type: "text",
      rows: 3,
      group: "case",
    }),
    defineField({
      name: "solution",
      title: "The solution",
      type: "text",
      rows: 3,
      group: "case",
    }),
    defineField({
      name: "results",
      title: "Results / Metrics",
      type: "array",
      group: "case",
      of: [
        {
          type: "object",
          fields: [
            { name: "metric", title: "Metric label", type: "string" },
            { name: "value", title: "Value", type: "string" },
          ],
          preview: {
            select: { title: "value", subtitle: "metric" },
          },
        },
      ],
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      group: "main",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      group: "main",
      initialValue: 0,
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
    {
      title: "Newest first",
      name: "newest",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "coverImage",
    },
  },
});
