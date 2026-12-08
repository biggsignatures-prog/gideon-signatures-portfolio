import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Portfolio project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Project title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: [{ title: "Graphic Design", value: "graphic-design" }, { title: "Video Editing", value: "video-editing" }, { title: "Creative Direction", value: "creative-direction" }] },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "client", title: "Client / Brand", type: "string" }),
    defineField({ name: "year", title: "Year", type: "number" }),
    defineField({ name: "role", title: "My role", type: "string" }),
    defineField({ name: "summary", title: "Short summary", type: "text", rows: 3 }),
    defineField({ name: "coverImage", title: "Cover image", type: "image", options: { hotspot: true } }),
    defineField({ name: "gallery", title: "Project gallery", type: "array", of: [{ type: "image", options: { hotspot: true } }] }),
    defineField({ name: "videoUrl", title: "YouTube / Vimeo URL", type: "url" }),
    defineField({ name: "videoFile", title: "Uploaded video (optional)", type: "file", options: { accept: "video/*" } }),
    defineField({ name: "description", title: "Case study", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "featured", title: "Feature on homepage", type: "boolean", initialValue: false }),
    defineField({ name: "sortOrder", title: "Display order", type: "number", initialValue: 100 }),
  ],
  orderings: [{ title: "Display order", name: "sortOrder", by: [{ field: "sortOrder", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "client", media: "coverImage" } },
});
