import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "odyuf1c4m";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const sanityConfigured = Boolean(projectId && projectId !== "your-project-id");

export const sanityClient = sanityConfigured
  ? createClient({
      projectId: projectId as string,
      dataset,
      apiVersion: "2025-02-19",
      useCdn: true,
    })
  : null;

export async function getPortfolioProjects() {
  if (!sanityClient) return [];

  try {
    return await sanityClient.fetch(
      `*[_type == "project" && defined(slug.current)] | order(coalesce(sortOrder, 100) asc, _createdAt desc) {
        "title": title,
        "slug": slug.current,
        "category": category,
        "client": client,
        "year": year,
        "role": role,
        "summary": summary,
        "coverUrl": coverImage.asset->url,
        "videoUrl": videoUrl,
        "featured": featured
      }`,
      {},
      { next: { revalidate: 60 } }
    );
  } catch {
    return [];
  }
}
