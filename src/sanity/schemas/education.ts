import { defineType, defineField } from "sanity";

export const education = defineType({
  name: "education",
  title: "Education",
  type: "document",
  fields: [
    defineField({
      name: "degree",
      title: "Degree / Certification",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "school",
      title: "School / Institution",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "field",
      title: "Field of study",
      type: "string",
    }),
    defineField({
      name: "startYear",
      title: "Start year",
      type: "number",
    }),
    defineField({
      name: "endYear",
      title: "End year",
      type: "number",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
  ],
  orderings: [
    {
      title: "Most recent",
      name: "recent",
      by: [{ field: "endYear", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "degree", subtitle: "school" },
  },
});
