import type { ReactNode } from "react";
import Image from "next/image";
import ContactPhone from "./contact-phone";
import ContactSocials from "./contact-socials";
import { ExternalLink, externalLinkProps } from "./external-link";
import HeroBust from "./hero-bust";
import { articles, certifications, experience, profile, sections, skillGroups, videos, work } from "./portfolio-content";
import { ActionLink, PortfolioMotion } from "./portfolio-motion";
import SectionMenu from "./section-menu";
import { siteUrl } from "./site-info";
import VideoCard from "./video-card";

const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl.href,
  name: `${profile.name} | ${profile.title}`,
  mainEntity: {
    "@type": "Person",
    "@id": new URL("#rohan-srivastava", siteUrl).href,
    name: profile.name,
    jobTitle: profile.title,
    description: profile.summary,
    url: siteUrl.href,
    sameAs: [profile.linkedin, profile.github, profile.medium, profile.x],
  },
};

function SectionHeading({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div className="section-title">
      <h2 id={`${id}-heading`}>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="status-row">
        <p><i aria-hidden="true" /> Noida, India&nbsp; // &nbsp;Backend engineering</p>
        <p className="discipline">Go · APIs · Cloud integrations</p>
      </div>
      <div className="hero-art" aria-hidden="true">
        <Image src="/images/hero/landscape.webp" alt="" fill sizes="100vw" preload />
      </div>
      <HeroBust />
      <div className="hero-inner">
        <div className="hero-name" id="main-content" tabIndex={-1}>
          <h1 id="hero-title">Rohan<br /><span>Srivastava</span></h1>
          <p className="role">{profile.title}</p>
          <p className="hero-summary">{profile.summary}</p>
        </div>
        <div className="hero-actions">
          <ActionLink className="button button-gold" href={profile.linkedin} {...externalLinkProps}>
            LinkedIn <span aria-hidden="true">↗</span>
          </ActionLink>
          <ActionLink className="button button-muted" href={profile.resume} download>
            Resume <span className="file-label">PDF <span aria-hidden="true">↓</span></span>
          </ActionLink>
        </div>
      </div>
      <p className="hero-footnote">Go · Backend systems · Distributed software</p>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience section-wrap" id="experience" aria-labelledby="experience-heading">
      <SectionHeading id="experience" title="Experience">
        <strong className="degree-title">B.S. in Electrical Engineering, Purdue University</strong>
        Dean’s List, three semesters
      </SectionHeading>
      <div className="experience-list">
        {experience.map((item, index) => (
          <details className="experience-card" key={item.company}>
            <summary>
              <span className="card-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="role-heading">
                <span className="company-name">{item.company}</span>
                <span className="job-title">{item.role}</span>
                <span className="job-summary">{item.summary}</span>
              </span>
              <span className="job-period">{item.period}</span>
              <span className="card-arrow" aria-hidden="true" />
            </summary>
            <div className="experience-card-body">
              <ul className="job-highlights">
                {item.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section-wrap" id="certifications" aria-labelledby="certifications-heading">
      <SectionHeading id="certifications" title="Certifications">
        Engineering, English proficiency, and verified academic credentials.
      </SectionHeading>
      <ul className="certification-grid">
        {certifications.map(({ title, category, action, href, preview, previewAlt }) => (
          <li key={href}>
            <div className="certification-preview">
              <Image
                src={preview}
                alt={previewAlt}
                width={640}
                height={400}
                sizes="(max-width: 700px) calc(100vw - 80px), (max-width: 1440px) 30vw, 400px"
              />
            </div>
            <p className="eyebrow">{category}</p>
            <h3>{title}</h3>
            <ExternalLink className="text-link" href={href} aria-label={`${action}: ${title}`}>
              {action} <span aria-hidden="true">↗</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SelectedWork() {
  return (
    <section className="work-section section-wrap" id="work" aria-labelledby="work-heading">
      <SectionHeading id="work" title="Selected Work">
        A closer look at systems I helped build and the problems they solved.
      </SectionHeading>
      <div className="study-grid">
        {work.map(item => (
          <article className="study-card" key={item.image}>
            <Image
              src={`/images/work/${item.image}.webp`}
              alt={item.imageAlt}
              width={1280}
              height={720}
              sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1440px) calc(46vw - 10px), 650px"
            />
            <div className="study-copy">
              <p className="eyebrow">{item.organization}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <p className="project-stack">{item.stack}</p>
              {item.href && <ExternalLink className="text-link" href={item.href}>Visit Metafinity Games <span aria-hidden="true">↗</span></ExternalLink>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PortfolioMotion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="mobile-header">
        <a className="brand" href="#top">ROHAN SRIVASTAVA</a>
        <SectionMenu />
      </header>
      <main id="top">
        <Hero />
        <nav className="desktop-nav" aria-label="Section navigation">
          {sections.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <Experience />
        <section className="skills-section section-wrap" id="skills" aria-labelledby="skills-heading">
          <SectionHeading id="skills" title="Technical Skills">
            Go and Python for backend services, with tools for data storage, messaging, cloud deployment, and smart contracts.
          </SectionHeading>
          <dl className="skill-list">
            {skillGroups.map(({ name, stack }) => (
              <div key={name}><dt>{name}</dt><dd>{stack}</dd></div>
            ))}
          </dl>
        </section>
        <Certifications />
        <SelectedWork />
        <section className="writing-section section-wrap" id="writing" aria-labelledby="writing-heading">
          <SectionHeading id="writing" title="Technical Writing">
            Practical notes from building and debugging smart contracts with Kalp Studio.
          </SectionHeading>
          <ul className="article-list">
            {articles.map(article => (
              <li key={article.href}>
                <ExternalLink href={article.href}>
                  <span className="article-year">{article.year}</span>
                  <span><strong>{article.title}</strong><span className="article-description">{article.description}</span></span>
                  <span className="article-arrow" aria-hidden="true">↗</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </section>
        <section className="video-section section-wrap" id="talks" aria-labelledby="talks-heading">
          <SectionHeading id="talks" title="Workshops & Videos">
            Build a dApp step by step, or go behind the scenes at a Kalp Studio hackathon.
          </SectionHeading>
          <div className="video-grid">
            {videos.map(video => <VideoCard key={video.id} video={video} />)}
          </div>
        </section>
        <section className="contact section-wrap" id="contact" aria-labelledby="contact-heading">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-heading">Let’s talk.</h2>
            <p className="contact-intro">Reach out about backend engineering roles, Go projects, or speaking opportunities.</p>
          </div>
          <div className="contact-panel">
            <a className="text-link" href={`mailto:${profile.email}`}>Email: {profile.email}</a>
            <ContactPhone phone={profile.phone} />
            <ContactSocials />
          </div>
        </section>
      </main>
      <footer className="footer">
        <a className="brand" href="#top">ROHAN SRIVASTAVA</a>
        <p>{profile.title} · Noida, India</p>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </PortfolioMotion>
  );
}
