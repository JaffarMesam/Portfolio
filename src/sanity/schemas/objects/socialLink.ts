import { defineType, defineField } from "sanity";

export const socialLink = defineType({
  name: "socialLink",
  title: "Social Link",
  type: "object",
  fields: [
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: {
        list: [
          { title: "GitHub", value: "github" },
          { title: "LinkedIn", value: "linkedin" },
          { title: "Twitter / X", value: "twitter" },
          { title: "Dribbble", value: "dribbble" },
          { title: "Behance", value: "behance" },
          { title: "Instagram", value: "instagram" },
          { title: "YouTube", value: "youtube" },
          { title: "Upwork", value: "upwork" },
          { title: "Fiverr", value: "fiverr" },
          { title: "Shopify Partners", value: "shopify" },
          { title: "Website", value: "website" },
          { title: "Email", value: "email" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (Rule) =>
        Rule.uri({ scheme: ["http", "https", "mailto", "tel"] }).required(),
    }),
    defineField({
      name: "label",
      title: "Display label (optional)",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "platform", subtitle: "url" },
  },
});
