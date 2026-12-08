import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { sanityClient } from "../../../lib/sanity";
import Link from "next/link";

type Project = {
  title: string;
  client?: string;
  category?: string;
  year?: number;
  role?: string;
  summary?: string;
  coverUrl?: string;
  videoUrl?: string;
  gallery?: string[];
  description?: unknown[];
};

async function getProject(slug: string): Promise<Project | null> {
  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch(
      `*[_type == "project" && slug.current == $slug][0] {
        title, client, category, year, role, summary,
        "coverUrl": coverImage.asset->url,
        "gallery": gallery[].asset->url,
        videoUrl,
        description
      }`,
      { slug },
      { next: { revalidate: 60 } }
    );
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  return {
    title: project ? `${project.title} — Gideon Signatures` : "Project — Gideon Signatures",
    description: project?.summary || "A selected project from Gideon Signatures.",
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <main className="case-study">
      <header className="case-header">
        <Link className="wordmark" href="/"><span className="wordmark-symbol">G.</span><span>GIDEON <i>SIGNATURES</i></span></Link>
        <Link className="text-link" href="/#work">Back to selected work <span>↖</span></Link>
      </header>
      <section className="case-intro">
        <p className="eyebrow">{project.category?.replace("-", " ") || "SELECTED PROJECT"} · {project.year || "PORTFOLIO"}</p>
        <h1>{project.title}</h1>
        {project.summary && <p className="case-summary">{project.summary}</p>}
        <div className="case-facts">
          {project.client && <div><small>CLIENT</small><strong>{project.client}</strong></div>}
          {project.role && <div><small>MY ROLE</small><strong>{project.role}</strong></div>}
          {project.year && <div><small>YEAR</small><strong>{project.year}</strong></div>}
        </div>
      </section>
      {project.coverUrl && <div className="case-cover" style={{ backgroundImage: `url("${project.coverUrl}")` }} role="img" aria-label={`${project.title} project cover`} />}
      {project.description && <section className="case-body"><PortableText value={project.description as never} /></section>}
      {project.videoUrl && <p className="case-video"><a href={project.videoUrl} target="_blank" rel="noreferrer">View project video ↗</a></p>}
      {project.gallery && project.gallery.length > 0 && <section className="case-gallery">{project.gallery.map((src, index) => <div key={src + index} className="case-gallery-image" style={{ backgroundImage: `url("${src}")` }} role="img" aria-label={`${project.title} gallery image ${index + 1}`} />)}</section>}
      <footer className="case-footer"><Link href="/#contact">Have a project in mind? Let&apos;s talk ↗</Link><span>GIDEON SIGNATURES © 2026</span></footer>
    </main>
  );
}
