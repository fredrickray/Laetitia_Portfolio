'use client';

import { useState } from 'react';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { projects, categories, type Project } from '@/data/projects';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');

  const filtered =
    activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="projects-page">
      <section className="projects-hero">
        <div className="container">
          <Reveal>
            <p className="section-label">Work</p>
            <h1>
              Projects shaped
              <br />
              by users & clarity
            </h1>
            <p className="hero-desc">
              Case studies across AI, web products, and design-minded builds — each focused on
              problem, process, and outcome.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="filter-bar">
        <div className="container">
          <div className="filters" role="tablist" aria-label="Project categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="list-section">
        <div className="container">
          <div className="project-list">
            {filtered.map((project, i) => (
              <Reveal key={project.slug} delay={i * 50}>
                <ProjectBlock project={project} />
              </Reveal>
            ))}
            {filtered.length === 0 && (
              <p className="empty">No projects in this category yet.</p>
            )}
          </div>
        </div>
      </section>

      <section className="projects-cta">
        <div className="container">
          <Reveal>
            <h2>Want to collaborate on a product experience?</h2>
            <p>Happy to talk about design, web builds, content, or hybrid roles.</p>
            <Link href="/contact" className="btn btn-primary">
              Discuss a project
            </Link>
          </Reveal>
        </div>
      </section>

      <style jsx>{`
        .projects-hero {
          padding: 80px 0 48px;
          background: var(--bg-hero);
        }

        .projects-hero h1 {
          font-size: clamp(36px, 6vw, 56px);
          margin-bottom: 16px;
        }

        .hero-desc {
          font-size: 17px;
          color: var(--text-secondary);
          max-width: 540px;
          line-height: 1.7;
        }

        .filter-bar {
          position: sticky;
          top: var(--nav-height);
          z-index: 50;
          padding: 16px 0;
          background: var(--navbar-bg);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }

        .filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .filter {
          font-family: var(--font-mono), monospace;
          font-size: 12px;
          letter-spacing: 0.04em;
          padding: 8px 14px;
          background: transparent;
          border: 1px solid var(--border);
          color: var(--text-secondary);
          cursor: pointer;
          border-radius: 999px;
          transition: all 0.2s ease;
        }

        .filter:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .filter.active {
          background: var(--primary);
          border-color: var(--primary);
          color: #fff;
        }

        .list-section {
          padding: 48px 0 80px;
          background: var(--bg-primary);
        }

        .project-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .empty {
          color: var(--text-muted);
          padding: 24px 0;
        }

        .projects-cta {
          padding: 80px 0;
          background: var(--bg-secondary);
          border-top: 1px solid var(--border);
        }

        .projects-cta h2 {
          font-size: clamp(28px, 4vw, 36px);
          margin-bottom: 12px;
        }

        .projects-cta p {
          color: var(--text-secondary);
          margin-bottom: 28px;
          max-width: 440px;
        }
      `}</style>
    </div>
  );
}

function ProjectBlock({ project }: { project: Project }) {
  return (
    <article className="block">
      <div className="block-main">
        <div>
          <div className="block-top">
            <span className="cat mono">{project.category}</span>
          </div>
          <h2>{project.title}</h2>
          <p>{project.summary}</p>
          <div className="meta-grid">
            <div>
              <span className="mono label">Problem</span>
              <p>{project.problem}</p>
            </div>
            <div>
              <span className="mono label">Outcome</span>
              <p>{project.outcome}</p>
            </div>
          </div>
          <div className="tags">
            {project.tools.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <div className="actions">
          <Link href={`/projects/${project.slug}`} className="btn btn-secondary btn-sm">
            Case study
          </Link>
        </div>
      </div>

      <style jsx>{`
        .block {
          border: 1px solid var(--border);
          background: var(--bg-card);
          border-radius: var(--radius);
          transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
        }

        .block:hover {
          border-color: var(--border-hover);
          transform: translateY(-3px);
          box-shadow: var(--shadow-card);
        }

        .block-main {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 24px;
          padding: 28px;
          align-items: start;
        }

        .block-top {
          margin-bottom: 10px;
        }

        .cat {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--primary);
        }

        h2 {
          font-size: 26px;
          margin-bottom: 10px;
        }

        p {
          font-size: 15px;
          color: var(--text-secondary);
          line-height: 1.65;
          max-width: 680px;
          margin-bottom: 14px;
        }

        .meta-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }

        .label {
          display: block;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 6px;
        }

        .meta-grid p {
          font-size: 13px;
          margin-bottom: 0;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .tags span {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          color: var(--text-muted);
          border: 1px solid var(--border);
          padding: 4px 10px;
          border-radius: 999px;
        }

        .actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: flex-end;
        }

        @media (max-width: 720px) {
          .block-main,
          .meta-grid {
            grid-template-columns: 1fr;
          }

          .actions {
            align-items: flex-start;
          }
        }
      `}</style>
    </article>
  );
}
