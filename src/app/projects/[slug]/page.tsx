'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import Reveal from '@/components/Reveal';
import { getProjectBySlug } from '@/data/projects';

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="missing">
        <div className="container">
          <h1>Project not found</h1>
          <p>That case study doesn&apos;t exist yet.</p>
          <Link href="/projects" className="btn btn-primary">
            Back to work
          </Link>
        </div>
        <style jsx>{`
          .missing {
            padding: 120px 0;
          }
          h1 {
            margin-bottom: 12px;
          }
          p {
            color: var(--text-secondary);
            margin-bottom: 24px;
          }
        `}</style>
      </div>
    );
  }

  const sections = [
    { label: 'Problem', body: project.problem },
    { label: 'Role', body: project.role },
    { label: 'Contribution', body: project.contribution },
    { label: 'Outcome', body: project.outcome },
  ];

  return (
    <div className="detail">
      <header className="detail-header">
        <div className="container">
          <Reveal>
            <div className="breadcrumb mono">
              <Link href="/projects">Work</Link>
              <span>/</span>
              <span>{project.title}</span>
            </div>
            <p className="cat mono">{project.category}</p>
            <h1>{project.title}</h1>
            <p className="summary">{project.summary}</p>
            <div className="tags">
              {project.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </header>

      <section className="detail-body">
        <div className="container layout">
          <div className="story">
            {sections.map((section, i) => (
              <Reveal key={section.label} delay={i * 60}>
                <article className="block">
                  <span className="mono index">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h2>{section.label}</h2>
                    <p>{section.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <aside className="aside">
            <Reveal delay={100}>
              <div className="aside-card">
                <h3>Highlights</h3>
                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href="/contact" className="btn btn-primary">
                  Talk about this work
                </Link>
                <Link href="/projects" className="btn btn-secondary">
                  All projects
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <style jsx>{`
        .detail-header {
          padding: 64px 0 48px;
          background: var(--bg-hero);
          border-bottom: 1px solid var(--border);
        }

        .breadcrumb {
          display: flex;
          gap: 10px;
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 20px;
        }

        .breadcrumb :global(a) {
          color: var(--text-muted);
        }

        .cat {
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--primary);
          margin-bottom: 12px;
        }

        h1 {
          font-size: clamp(34px, 5vw, 52px);
          margin-bottom: 16px;
        }

        .summary {
          max-width: 680px;
          font-size: 17px;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 22px;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tags span {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          padding: 5px 10px;
          border: 1px solid var(--border);
          border-radius: 999px;
          color: var(--text-secondary);
          background: var(--primary-soft);
        }

        .detail-body {
          padding: 64px 0 96px;
        }

        .layout {
          display: grid;
          grid-template-columns: 1.4fr 0.75fr;
          gap: 40px;
          align-items: start;
        }

        .block {
          display: grid;
          grid-template-columns: 48px 1fr;
          gap: 16px;
          padding: 28px 0;
          border-bottom: 1px solid var(--border);
        }

        .index {
          font-size: 12px;
          color: var(--primary);
          padding-top: 6px;
        }

        .block h2 {
          font-size: 22px;
          margin-bottom: 10px;
        }

        .block p {
          color: var(--text-secondary);
          line-height: 1.7;
          max-width: 640px;
        }

        .aside-card {
          position: sticky;
          top: calc(var(--nav-height) + 24px);
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .aside-card h3 {
          font-size: 18px;
          margin-bottom: 4px;
        }

        .aside-card ul {
          list-style: none;
          margin-bottom: 12px;
        }

        .aside-card li {
          position: relative;
          padding-left: 14px;
          margin-bottom: 10px;
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.55;
        }

        .aside-card li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 8px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
        }

        @media (max-width: 900px) {
          .layout {
            grid-template-columns: 1fr;
          }

          .aside-card {
            position: static;
          }
        }
      `}</style>
    </div>
  );
}
