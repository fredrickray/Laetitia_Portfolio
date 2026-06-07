'use client';

import Link from 'next/link';
import { profile } from '@/data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div>
            <Link href="/" className="logo">
              <span className="logo-mark">LN</span>
              <span>{profile.name}</span>
            </Link>
            <p className="footer-desc">
              UI/UX designer, web developer, and digital storyteller building user-centered
              experiences.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <h4>Navigate</h4>
              <ul>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/projects">Work</Link>
                </li>
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4>Connect</h4>
              <ul>
                <li>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {year} {profile.name}
          </p>
          <p className="mono status">Open to new opportunities</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border);
          padding: 56px 0 24px;
        }

        .footer-container {
          max-width: var(--container-max);
          margin: 0 auto;
          padding: 0 24px;
        }

        .footer-main {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 48px;
          padding-bottom: 36px;
          border-bottom: 1px solid var(--border);
        }

        .logo {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-display), sans-serif;
          font-weight: 700;
          font-size: 18px;
          margin-bottom: 14px;
          color: var(--text-primary);
        }

        .logo:hover {
          color: var(--text-primary);
        }

        .logo-mark {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: var(--primary-soft);
          color: var(--primary);
          font-size: 11px;
        }

        .footer-desc {
          color: var(--text-secondary);
          font-size: 14px;
          max-width: 340px;
          line-height: 1.7;
        }

        .footer-links {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        h4 {
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 16px;
        }

        ul {
          list-style: none;
        }

        li {
          margin-bottom: 10px;
        }

        li :global(a) {
          color: var(--text-secondary);
          font-size: 14px;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 22px;
          color: var(--text-muted);
          font-size: 13px;
          gap: 12px;
          flex-wrap: wrap;
        }

        .status {
          color: var(--primary);
          font-size: 12px;
        }

        @media (max-width: 768px) {
          .footer-main {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
}
