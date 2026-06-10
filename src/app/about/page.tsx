'use client';

import Link from 'next/link';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import ResumeModal from '@/components/ResumeModal';
import { profile } from '@/data/profile';
import { experience } from '@/data/experience';
import { skillGroups } from '@/data/skills';

export default function AboutPage() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <Reveal>
            <p className="section-label">About</p>
            <h1>
              Bridging design,
              <br />
              development,
              <br />
              and storytelling
            </h1>
            <p className="lede">
              {profile.about} {profile.aboutExtended}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="stack-section">
        <div className="container">
          <Reveal>
            <p className="section-label">Skills</p>
            <h2 className="section-title">What I work with</h2>
          </Reveal>
          <div className="stack-grid">
            {skillGroups.map((group, i) => (
              <Reveal key={group.label} delay={i * 50}>
                <div className="stack-group">
                  <h3 className="mono">{group.label}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="timeline-section">
        <div className="container">
          <Reveal>
            <p className="section-label">Experience</p>
            <h2 className="section-title">A path shaped by practice</h2>
          </Reveal>
          <div className="timeline">
            {experience.map((item, i) => (
              <Reveal key={item.id} delay={i * 40}>
                <article className="timeline-item">
                  <div className="meta">
                    <span className="year mono">{item.period}</span>
                    <span className="loc mono">{item.location}</span>
                  </div>
                  <div>
                    <h3>
                      {item.role}
                      <span className="company"> · {item.company}</span>
                    </h3>
                    <p>{item.bullets.join(' ')}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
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

      <section className="principles">
        <div className="container">
          <Reveal>
            <p className="section-label">Approach</p>
            <h2 className="section-title">How I work</h2>
          </Reveal>
          <div className="principle-list">
            {profile.principles.map((p, i) => (
              <Reveal key={p.n} delay={i * 70}>
                <div className="principle">
                  <span className="n mono">{p.n}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="about-cta">
              <Link href="/contact" className="btn btn-primary">
                Get in touch
              </Link>
              <Link href="/projects" className="btn btn-secondary">
                See work
              </Link>
              <button type="button" className="btn btn-secondary" onClick={() => setResumeOpen(true)}>
                View resume
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <style jsx>{`
        .about-hero {
          padding: 80px 0 72px;
          background: var(--bg-hero);
        }

        .about-hero h1 {
          font-size: clamp(36px, 6vw, 58px);
          margin-bottom: 24px;
          max-width: 720px;
        }

        .lede {
          font-size: 17px;
          color: var(--text-secondary);
          max-width: 640px;
          line-height: 1.75;
        }

        .stack-section,
        .education {
          padding: var(--section-padding) 0;
          background: var(--bg-secondary);
          border-top: 1px solid var(--border);
        }

        .stack-grid {
          margin-top: 40px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0 32px;
          border-top: 1px solid var(--border);
        }

        .stack-group {
          padding: 28px 0;
          border-bottom: 1px solid var(--border);
        }

        .stack-group h3 {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--primary);
          margin-bottom: 16px;
          font-weight: 500;
        }

        .stack-group ul {
          list-style: none;
        }

        .stack-group li {
          font-size: 15px;
          padding: 6px 0;
        }

        .timeline-section,
        .principles {
          padding: var(--section-padding) 0;
          background: var(--bg-primary);
          border-top: 1px solid var(--border);
        }

        .timeline {
          margin-top: 40px;
          max-width: 860px;
          border-top: 1px solid var(--border);
        }

        .timeline-item {
          display: grid;
          grid-template-columns: 180px 1fr;
          gap: 24px;
          padding: 28px 0;
          border-bottom: 1px solid var(--border);
        }

        .meta {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding-top: 4px;
        }

        .year {
          font-size: 12px;
          color: var(--text-muted);
        }

        .loc {
          font-size: 11px;
          color: var(--primary);
        }

        .timeline-item h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }

        .company {
          font-weight: 500;
          color: var(--text-secondary);
          font-family: var(--font-body), sans-serif;
          font-size: 16px;
        }

        .timeline-item p,
        .edu-desc,
        .principle p {
          font-size: 15px;
          color: var(--text-secondary);
          line-height: 1.65;
        }

        .edu-meta {
          font-size: 13px;
          color: var(--primary);
          margin: 8px 0 12px;
        }

        .edu-desc {
          max-width: 560px;
        }

        .principle-list {
          margin-top: 40px;
          border-top: 1px solid var(--border);
        }

        .principle {
          display: grid;
          grid-template-columns: 64px 1fr;
          gap: 20px;
          padding: 28px 0;
          border-bottom: 1px solid var(--border);
        }

        .n {
          font-size: 13px;
          color: var(--primary);
          padding-top: 4px;
        }

        .principle h3 {
          font-size: 20px;
          margin-bottom: 6px;
        }

        .principle p {
          max-width: 520px;
        }

        .about-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 40px;
        }

        @media (max-width: 720px) {
          .stack-grid,
          .timeline-item {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
