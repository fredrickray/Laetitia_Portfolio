'use client';

import Link from 'next/link';
import Reveal from '@/components/Reveal';
import HeroVisual from '@/components/HeroVisual';
import { profile } from '@/data/profile';
import { experience } from '@/data/experience';
import { skillGroups } from '@/data/skills';
import { featuredProjects } from '@/data/projects';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="brand mono">{profile.brand}</p>
            <h1>
              {profile.firstName}
              <br />
              Ngaji
            </h1>
            <p className="availability mono">
              <span className="avail-dot" />
              {profile.availability}
            </p>
            <p className="role mono">{profile.role}</p>
            <p className="lede">{profile.tagline}</p>
            <div className="hero-cta">
              <Link href="/projects" className="btn btn-primary">
                View work
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Contact
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <HeroVisual />
          </div>
        </div>
      </section>

      <section className="about-snap">
        <div className="container">
          <Reveal>
            <p className="section-label">Profile</p>
            <h2 className="section-title">Design, build, and tell the story</h2>
            <p className="section-desc">{profile.about}</p>
          </Reveal>
          <div className="highlight-grid">
            {profile.highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <article className="highlight-card">
                  <span className="mono num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="experience">
        <div className="container">
          <Reveal>
            <p className="section-label">Experience</p>
            <h2 className="section-title">Where I&apos;ve grown</h2>
            <p className="section-desc">
              From UI/UX internships to hands-on web development — learning by designing,
              testing, and shipping.
            </p>
          </Reveal>
          <div className="timeline">
            {experience.map((item, i) => (
              <Reveal key={item.id} delay={i * 70}>
                <article className="timeline-item">
                  <div className="timeline-meta">
                    <span className="mono period">{item.period}</span>
                    <span className="mono loc">{item.location}</span>
                    <span className={`mono focus ${item.focus}`}>{item.focus}</span>
                  </div>
                  <div className="timeline-body">
                    <h3>
                      {item.role}
                      <span className="company"> · {item.company}</span>
                    </h3>
                    <ul>
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <div className="tools">
                      {item.tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="skills">
        <div className="container">
          <Reveal>
            <p className="section-label">Capabilities</p>
            <h2 className="section-title">Skills I bring together</h2>
          </Reveal>
          <div className="skills-grid">
            {skillGroups.map((group, i) => (
              <Reveal key={group.label} delay={i * 60}>
                <div className="skill-group">
                  <h3 className="mono">{group.label}</h3>
                  <div className="pills">
                    {group.items.map((item, j) => (
                      <span
                        key={item}
                        className="pill"
                        style={{ animationDelay: `${i * 80 + j * 40}ms` }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="work">
        <div className="container">
          <Reveal>
            <p className="section-label">Selected work</p>
            <h2 className="section-title">Projects & case studies</h2>
            <p className="section-desc">
              Flagship academic work and internship builds — each framed around problem, role,
              tools, and outcome.
            </p>
          </Reveal>
          <div className="work-list">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 80}>
                <Link href={`/projects/${project.slug}`} className="work-card">
                  <div className="work-index mono">{String(i + 1).padStart(2, '0')}</div>
                  <div className="work-body">
                    <div className="work-meta">
                      <span className="mono cat">{project.category}</span>
                      <span className="mono role-line">{project.role}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="tools">
                      {project.tools.slice(0, 5).map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                  </div>
                  <span className="work-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={180}>
            <div className="work-footer">
              <Link href="/projects" className="btn btn-secondary">
                All work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="education">
        <div className="container">
          <Reveal>
            <p className="section-label">Education</p>
            <h2 className="section-title">{profile.education.degree}</h2>
            <p className="edu-meta mono">
              {profile.education.school} · {profile.education.period} · {profile.education.location}
            </p>
            <p className="edu-desc">{profile.education.description}</p>
          </Reveal>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <Reveal>
            <div className="cta-inner">
              <h2>Building something people should enjoy using?</h2>
              <p>
                Open to internships, junior roles, freelance collaboration, and teams that care
                about design, clarity, and communication.
              </p>
              <div className="cta-actions">
                <Link href="/contact" className="btn btn-primary">
                  Start a conversation
                </Link>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <style jsx>{`
        .hero {
          position: relative;
          min-height: calc(100vh - var(--nav-height));
          display: flex;
          align-items: stretch;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background: var(--bg-hero);
          z-index: 0;
        }

        .hero-grid {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: var(--container-max);
          margin: 0 auto;
          padding: 56px 24px;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 48px;
          align-items: center;
        }

        .brand {
          font-size: 12px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--primary);
          margin-bottom: 18px;
          animation: fade-up 0.7s ease both;
        }

        .hero-copy h1 {
          font-size: clamp(48px, 8vw, 78px);
          margin-bottom: 18px;
          animation: fade-up 0.75s ease 0.06s both;
        }

        .availability {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 16px;
          animation: fade-up 0.7s ease 0.1s both;
        }

        .avail-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--primary);
          animation: pulse-dot 2s ease-in-out infinite;
        }

        .role {
          font-size: 12px;
          color: var(--text-secondary);
          letter-spacing: 0.04em;
          margin-bottom: 16px;
          animation: fade-up 0.7s ease 0.14s both;
        }

        .lede {
          font-size: 17px;
          color: var(--text-secondary);
          max-width: 440px;
          line-height: 1.7;
          margin-bottom: 28px;
          animation: fade-up 0.7s ease 0.18s both;
        }

        .hero-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          animation: fade-up 0.7s ease 0.24s both;
        }

        .about-snap,
        .skills,
        .education,
        .cta {
          padding: var(--section-padding) 0;
        }

        .about-snap,
        .skills,
        .cta {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border);
        }

        .experience,
        .work,
        .education {
          background: var(--bg-primary);
        }

        .experience,
        .work {
          padding: var(--section-padding) 0;
          border-top: 1px solid var(--border);
        }

        .highlight-grid {
          margin-top: 40px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .highlight-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 24px;
          min-height: 180px;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .highlight-card:hover {
          transform: translateY(-4px);
          border-color: var(--border-hover);
          box-shadow: var(--shadow-card);
        }

        .num {
          font-size: 12px;
          color: var(--primary);
          display: block;
          margin-bottom: 16px;
        }

        .highlight-card h3 {
          font-size: 20px;
          margin-bottom: 10px;
        }

        .highlight-card p {
          color: var(--text-secondary);
          font-size: 14px;
          line-height: 1.65;
        }

        .timeline {
          margin-top: 48px;
          border-left: 2px solid var(--border);
          padding-left: 28px;
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .timeline-item {
          position: relative;
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 24px;
          padding: 8px 0 12px;
        }

        .timeline-item::before {
          content: '';
          position: absolute;
          left: -35px;
          top: 14px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--primary);
          box-shadow: 0 0 0 4px var(--primary-soft);
        }

        .timeline-meta {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-top: 4px;
        }

        .period {
          font-size: 12px;
          color: var(--text-muted);
        }

        .loc,
        .focus {
          font-size: 11px;
          color: var(--primary);
        }

        .focus {
          width: fit-content;
          padding: 4px 10px;
          border-radius: 999px;
          background: var(--primary-soft);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .focus.development {
          background: var(--accent-soft);
          color: var(--accent);
        }

        .focus.marketing {
          background: color-mix(in srgb, var(--primary) 12%, transparent);
          color: var(--primary-light);
        }

        .timeline-body h3 {
          font-size: 20px;
          margin-bottom: 12px;
        }

        .company {
          font-family: var(--font-body), sans-serif;
          font-weight: 500;
          color: var(--text-secondary);
          font-size: 16px;
        }

        .timeline-body ul {
          list-style: none;
          margin-bottom: 14px;
        }

        .timeline-body li {
          position: relative;
          padding-left: 16px;
          margin-bottom: 8px;
          color: var(--text-secondary);
          font-size: 14px;
          line-height: 1.6;
        }

        .timeline-body li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 9px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
        }

        .tools {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tools span,
        .pill {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          color: var(--text-muted);
          border: 1px solid var(--border);
          padding: 5px 10px;
          border-radius: 999px;
          background: var(--bg-card);
        }

        .skills-grid {
          margin-top: 40px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .skill-group {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 24px;
          transition: border-color 0.3s ease, transform 0.3s ease;
        }

        .skill-group:hover {
          border-color: var(--border-hover);
          transform: translateY(-3px);
        }

        .skill-group h3 {
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--primary);
          margin-bottom: 16px;
          font-weight: 500;
        }

        .pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .pill {
          animation: pill-in 0.55s ease both;
        }

        .work-list {
          margin-top: 48px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .work-card {
          display: grid;
          grid-template-columns: 56px 1fr 40px;
          gap: 20px;
          align-items: start;
          padding: 28px;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          background: var(--bg-card);
          color: inherit;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .work-card:hover {
          color: inherit;
          transform: translateY(-4px);
          border-color: var(--border-hover);
          box-shadow: var(--shadow-card);
        }

        .work-card:hover .work-arrow {
          color: var(--primary);
          transform: translateX(4px);
        }

        .work-index {
          font-size: 13px;
          color: var(--text-muted);
          padding-top: 6px;
        }

        .work-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 16px;
          margin-bottom: 10px;
        }

        .cat {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--primary);
        }

        .role-line {
          font-size: 11px;
          color: var(--text-muted);
        }

        .work-body h3 {
          font-size: 24px;
          margin-bottom: 8px;
        }

        .work-body p {
          font-size: 15px;
          color: var(--text-secondary);
          max-width: 640px;
          margin-bottom: 14px;
          line-height: 1.65;
        }

        .work-arrow {
          font-size: 22px;
          color: var(--text-muted);
          transition: all 0.25s ease;
          padding-top: 4px;
          text-align: right;
        }

        .work-footer {
          margin-top: 32px;
        }

        .edu-meta {
          font-size: 13px;
          color: var(--primary);
          margin: 8px 0 12px;
        }

        .edu-desc {
          color: var(--text-secondary);
          max-width: 560px;
          line-height: 1.7;
        }

        .cta-inner {
          max-width: 620px;
        }

        .cta-inner h2 {
          font-size: clamp(28px, 4vw, 40px);
          margin-bottom: 14px;
        }

        .cta-inner p {
          color: var(--text-secondary);
          margin-bottom: 28px;
          line-height: 1.7;
        }

        .cta-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        @media (max-width: 960px) {
          .hero-grid,
          .highlight-grid,
          .skills-grid,
          .timeline-item {
            grid-template-columns: 1fr;
          }

          .work-card {
            grid-template-columns: 40px 1fr;
          }

          .work-arrow {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .hero-copy h1 {
            font-size: 52px;
          }

          .timeline {
            padding-left: 22px;
          }

          .timeline-item::before {
            left: -29px;
          }
        }
      `}</style>
    </>
  );
}
