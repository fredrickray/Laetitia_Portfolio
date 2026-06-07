'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import ResumeModal from './ResumeModal';
import { profile } from '@/data/profile';

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <Link href="/" className="logo">
            <span className="logo-mark">LN</span>
            <span className="logo-text">{profile.firstName}</span>
          </Link>

          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${pathname === link.href ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              className="nav-link resume-mobile"
              onClick={() => {
                setIsMenuOpen(false);
                setResumeOpen(true);
              }}
            >
              Resume
            </button>
          </div>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? '◐' : '☀'}
            </button>

            <button
              type="button"
              className="btn btn-secondary resume-btn"
              onClick={() => setResumeOpen(true)}
            >
              Resume
            </button>

            <Link href="/contact" className="btn btn-primary hire-btn">
              Let&apos;s talk
            </Link>

            <button
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`hamburger ${isMenuOpen ? 'active' : ''}`} />
            </button>
          </div>
        </div>

        <style jsx>{`
          .navbar {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            height: var(--nav-height);
            display: flex;
            align-items: center;
            background: var(--navbar-bg);
            backdrop-filter: blur(14px);
            border-bottom: 1px solid var(--border);
          }

          .navbar-container {
            max-width: var(--container-max);
            width: 100%;
            margin: 0 auto;
            padding: 0 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .logo {
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 700;
            color: var(--text-primary);
          }

          .logo:hover {
            color: var(--text-primary);
          }

          .logo-mark {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            display: grid;
            place-items: center;
            background: var(--primary-soft);
            color: var(--primary);
            font-family: var(--font-display), sans-serif;
            font-size: 12px;
            letter-spacing: 0.04em;
          }

          .logo-text {
            font-family: var(--font-display), sans-serif;
            font-size: 17px;
          }

          .nav-links {
            display: flex;
            align-items: center;
            gap: 28px;
          }

          .nav-link {
            font-size: 14px;
            font-weight: 500;
            color: var(--text-secondary);
            position: relative;
            background: none;
            border: none;
            cursor: pointer;
            font-family: inherit;
            padding: 0;
          }

          .nav-link:hover,
          .nav-link.active {
            color: var(--primary);
          }

          .nav-link.active::after {
            content: '';
            position: absolute;
            bottom: -6px;
            left: 0;
            right: 0;
            height: 2px;
            border-radius: 2px;
            background: var(--primary);
          }

          .nav-actions {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .theme-toggle {
            width: 40px;
            height: 40px;
            border-radius: 999px;
            border: 1px solid var(--border);
            background: transparent;
            color: var(--text-secondary);
            cursor: pointer;
            font-size: 16px;
          }

          .theme-toggle:hover {
            border-color: var(--primary);
            color: var(--primary);
          }

          .hire-btn,
          .resume-btn {
            padding: 10px 18px;
          }

          .menu-toggle {
            display: none;
            background: none;
            border: none;
            cursor: pointer;
            padding: 8px;
          }

          .hamburger {
            display: block;
            width: 22px;
            height: 2px;
            background: var(--text-primary);
            position: relative;
          }

          .hamburger::before,
          .hamburger::after {
            content: '';
            position: absolute;
            width: 22px;
            height: 2px;
            background: var(--text-primary);
            left: 0;
          }

          .hamburger::before {
            top: -7px;
          }

          .hamburger::after {
            bottom: -7px;
          }

          .hamburger.active {
            background: transparent;
          }

          .hamburger.active::before {
            top: 0;
            transform: rotate(45deg);
          }

          .hamburger.active::after {
            bottom: 0;
            transform: rotate(-45deg);
          }

          .resume-mobile {
            display: none;
          }

          @media (max-width: 820px) {
            .nav-links {
              position: fixed;
              top: var(--nav-height);
              left: 0;
              right: 0;
              background: var(--bg-primary);
              flex-direction: column;
              align-items: flex-start;
              padding: 24px;
              gap: 18px;
              border-bottom: 1px solid var(--border);
              transform: translateY(-12px);
              opacity: 0;
              visibility: hidden;
              transition: all 0.28s ease;
            }

            .nav-links.active {
              transform: translateY(0);
              opacity: 1;
              visibility: visible;
            }

            .menu-toggle {
              display: block;
            }

            .hire-btn,
            .resume-btn {
              display: none;
            }

            .resume-mobile {
              display: block;
            }
          }
        `}</style>
      </nav>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
