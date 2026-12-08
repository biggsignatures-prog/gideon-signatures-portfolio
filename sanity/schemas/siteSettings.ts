import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Website settings",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Professional name", type: "string" }),
    defineField({ name: "headline", title: "Main headline", type: "string" }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 4 }),
    defineField({ name: "email", title: "Contact email", type: "string" }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
    defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
    defineField({ name: "availability", title: "Availability note", type: "string" }),
  ],
  preview: { prepare: () => ({ title: "Website settings" }) },
});
