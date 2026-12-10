import { getPortfolioProjects } from "../lib/sanity";

type ProjectCard = {
  number: string;
  name: string;
  category: string;
  type: string;
  className: string;
  mark: string;
  headline: string;
  note: string;
  coverUrl?: string;
  slug?: string;
};

const projects: ProjectCard[] = [
  {
    number: "01",
    name: "Spendify",
    category: "Fintech · Brand campaigns · Motion",
    type: "graphic",
    className: "project-spendify",
    mark: "S",
    headline: "Make money make sense.",
    note: "Selected campaign and product visuals",
  },
  {
    number: "02",
    name: "RYD Learning",
    category: "Education · Digital campaigns",
    type: "graphic",
    className: "project-ryd",
    mark: "RYD",
    headline: "A brighter start in tech.",
    note: "Learning experiences for the next generation",
  },
  {
    number: "03",
    name: "MBKonsult",
    category: "Career development · Campaign design",
    type: "graphic",
    className: "project-mbk",
    mark: "MB",
    headline: "Make your experience count.",
    note: "Career growth and professional storytelling",
  },
  {
    number: "04",
    name: "Stories That Inspire",
    category: "Video editing · YouTube storytelling",
    type: "video",
    className: "project-stories",
    mark: "PLAY",
    headline: "Every story deserves its moment.",
    note: "Vlog and storytelling edit · Remilekun Idowu",
  },
];

const services = [
  {
    number: "01",
    title: "Graphic Design",
    description:
      "Visual identities, campaign creatives and digital experiences built to communicate clearly and leave a lasting impression.",
    tags: ["Brand visuals", "Campaign design", "Social content", "Art direction"],
  },
  {
    number: "02",
    title: "Video Editing",
    description:
      "Story-led edits that hold attention, create emotion and turn raw footage into purposeful content.",
    tags: ["YouTube & vlog", "Promotional video", "Short-form content", "Motion-led edits"],
  },
  {
    number: "03",
    title: "Creative Direction",
    description:
      "A considered visual approach from the first idea to the final frame — aligning message, design and execution.",
    tags: ["Concept development", "Visual storytelling", "Content direction"],
  },
];

export default async function Home() {
  const liveProjects = await getPortfolioProjects();
  const visibleProjects: ProjectCard[] = liveProjects.length
    ? liveProjects.map((project: { title: string; category: string; client?: string; year?: number; role?: string; summary?: string; coverUrl?: string; slug: string }, index: number) => ({
        number: String(index + 1).padStart(2, "0"),
        name: project.title,
        category: project.category === "video-editing" ? "Video Editing" : project.category === "graphic-design" ? "Graphic Design" : "Creative Direction",
        type: project.category,
        className: project.category === "video-editing" ? "project-stories" : project.category === "graphic-design" ? "project-spendify" : "project-mbk",
        mark: project.category === "video-editing" ? "PLAY" : project.title.slice(0, 3).toUpperCase(),
        headline: project.summary || project.title,
        note: [project.client, project.role, project.year].filter(Boolean).join(" · ") || "Selected portfolio project",
        coverUrl: project.coverUrl,
        slug: project.slug,
      }))
    : projects;

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Gideon Signatures home">
          <span className="wordmark-symbol">G.</span>
          <span>GIDEON <i>SIGNATURES</i></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#services">What I do</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk <span>↗</span></a>
        </nav>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-kicker"><span className="status-dot" /> INDEPENDENT CREATIVE STUDIO · NIGERIA</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">CREATIVE DIRECTOR · DESIGNER · VIDEO EDITOR</p>
            <h1>Ideas into<br /><em>visuals.</em><br />Stories into<br /><em>impact.</em></h1>
            <p className="hero-intro">
              I&apos;m James Gideon Onyedikachi. I build thoughtful visuals and edit
              meaningful stories for brands, people and ideas ready to move forward.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore selected work <span>↘</span></a>
              <a className="text-link" href="#contact">Start a conversation <span>↗</span></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract creative studio artwork">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-block block-one">G</div>
            <div className="art-block block-two">S.</div>
            <div className="art-caption"><span>THE WORK IS THE SIGNATURE</span><b>GS / 001</b></div>
            <div className="art-vertical">DESIGN · STORY · IMPACT</div>
          </div>
        </div>
        <div className="hero-foot">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
          <span>DESIGN · VIDEO · CREATIVE <b>↗</b></span>
        </div>
      </section>

      <section className="work-section section-shell" id="work">
        <div className="section-heading">
          <div><p className="eyebrow">A FEW GOOD STORIES</p><h2>Selected <em>work.</em></h2></div>
          <p className="section-note">A growing collection of visual ideas, brand moments and stories shaped with intention.</p>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.number}>
              <a className="project-link" href={"slug" in project && project.slug ? `/work/${project.slug}` : "#contact"}>
              <div className={`project-art ${project.className}`} style={"coverUrl" in project && project.coverUrl ? { backgroundImage: `linear-gradient(rgba(0,0,0,.12), rgba(0,0,0,.12)), url("${project.coverUrl}")`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
                <div className="project-art-top"><span>{project.category}</span><span>({project.number})</span></div>
                {!("coverUrl" in project && project.coverUrl) && (
                  <div className="project-art-center">
                    <span className="project-mark">{project.mark}</span>
                    <strong>{project.headline}</strong>
                  </div>
                )}
                <div className="project-art-bottom"><span>GIDEON SIGNATURES</span><span>SELECTED WORK / 2026</span></div>
              </div>
              <div className="project-meta">
                <div><h3>{project.name}</h3><p>{project.note}</p></div>
                <span className="project-arrow">↗</span>
              </div>
              </a>
            </article>
          ))}
        </div>
        {liveProjects.length === 0 && <p className="work-footnote">DESIGNED PREVIEWS ARE SHOWN UNTIL PROJECTS ARE PUBLISHED IN THE PORTFOLIO CMS.</p>}
      </section>

      <section className="services-section" id="services">
        <div className="section-shell">
          <div className="section-heading light-heading">
            <div><p className="eyebrow">WHAT I BRING TO THE TABLE</p><h2>Good thinking.<br /><em>Beautiful execution.</em></h2></div>
            <p className="section-note">The right idea deserves the right form. I bring concept, craft and clarity together to make work that connects.</p>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-row" key={service.number}>
                <span className="service-number">{service.number}</span>
                <div className="service-main"><h3>{service.title}</h3><p>{service.description}</p></div>
                <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section section-shell" id="about">
        <div className="about-stamp"><span>GS</span><small>CREATIVE<br />PRACTICE<br />DESIGN · STORY · IMPACT</small></div>
        <div className="about-copy">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>Design with a point of view.<br /><em>Stories with a pulse.</em></h2>
          <p>
            I&apos;m James — a Creative Director, Graphic Designer and Video Editor
            with five years of experience helping ideas find their visual voice.
            My work moves between design and film, always guided by one question:
            how can this communicate better?
          </p>
          <p>
            From education and fintech to career development and personal
            storytelling, I enjoy collaborating with people who care about the
            details and the bigger picture.
          </p>
          <a className="text-link" href="https://www.instagram.com/gideon_signatures/" target="_blank" rel="noreferrer">Follow the process on Instagram <span>↗</span></a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-shell contact-inner">
          <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
          <h2>Let&apos;s make<br /><em>it matter.</em></h2>
          <p>Have a project, a story or an idea you&apos;re ready to bring to life? I&apos;d love to hear about it.</p>
          <a className="button button-light" href="https://www.instagram.com/gideon_signatures/" target="_blank" rel="noreferrer">Connect on Instagram <span>↗</span></a>
          <div className="contact-bottom"><span>GIDEON SIGNATURES © 2026</span><span>MADE WITH INTENTION, IN NIGERIA.</span></div>
        </div>
      </section>
    </main>
  );
}
