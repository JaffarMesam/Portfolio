import { defineType, defineField } from "sanity";

export const about = defineType({
  name: "about",
  title: "About",
  type: "document",
  fields: [
    defineField({
      name: "headline",
      title: "Section headline",
      type: "string",
      initialValue: "About me",
    }),
    defineField({
      name: "subheadline",
      title: "Section subheadline",
      type: "string",
    }),
    defineField({
      name: "shortBio",
      title: "Short bio (1-2 sentences)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "bio",
      title: "Full bio",
      type: "blockContent",
    }),
    defineField({
      name: "image",
      title: "About image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "highlights",
      title: "Highlights",
      description: "Bullet-style highlights shown next to the about copy.",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "value", title: "Value", type: "string" },
          ],
          preview: {
            select: { title: "label", subtitle: "value" },
          },
        },
      ],
    }),
    defineField({
      name: "techStack",
      title: "Tech stack tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
  ],
  preview: {
    prepare: () => ({ title: "About Page" }),
  },
});
