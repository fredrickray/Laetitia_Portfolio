'use client';

import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { profile } from '@/data/profile';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      formData.subject || 'Portfolio inquiry'
    )}&body=${encodeURIComponent(
      `From: ${formData.name} <${formData.email}>\n\n${formData.message}`
    )}`;
    window.location.href = mailto;

    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-layout">
          <Reveal>
            <div className="contact-info">
              <p className="section-label">Contact</p>
              <h1>
                Let&apos;s build
                <br />
                something clear
              </h1>
              <p className="lede">
                Open to internships, junior roles, freelance work, and collaborations across
                UI/UX, web development, and digital storytelling.
              </p>

              <div className="details">
                <a href={`mailto:${profile.email}`} className="detail">
                  <span className="label mono">Email</span>
                  <span className="value">{profile.email}</span>
                </a>
                <a href={profile.phoneHref} className="detail">
                  <span className="label mono">Phone</span>
                  <span className="value">{profile.phone}</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail"
                >
                  <span className="label mono">LinkedIn</span>
                  <span className="value">linkedin.com/in/laetitia-ngaji</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="form-panel">
              <div className="form-header">
                <h2>Send a message</h2>
                <p className="mono">Opens your mail client</p>
              </div>

              {submitted ? (
                <div className="success">
                  <p className="mono">Ready</p>
                  <h3>Mail client opened</h3>
                  <p>If nothing opened, email {profile.email} directly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="form">
                  <div className="row">
                    <div className="field">
                      <label htmlFor="name">Name</label>
                      <input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="subject">Subject</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select…</option>
                      <option value="Internship opportunity">Internship opportunity</option>
                      <option value="Junior role">Junior role</option>
                      <option value="Freelance / collaboration">Freelance / collaboration</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me a little about the role or project…"
                      rows={6}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Opening…' : 'Send message'}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <style jsx>{`
        .contact-page {
          min-height: calc(100vh - var(--nav-height));
          background: var(--bg-primary);
        }

        .container {
          max-width: var(--container-max);
          margin: 0 auto;
          padding: 80px 24px;
        }

        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          gap: 64px;
          align-items: start;
        }

        h1 {
          font-size: clamp(40px, 6vw, 56px);
          margin-bottom: 20px;
        }

        .lede {
          font-size: 16px;
          color: var(--text-secondary);
          line-height: 1.7;
          max-width: 420px;
          margin-bottom: 40px;
        }

        .details {
          display: flex;
          flex-direction: column;
          gap: 20px;
          border-top: 1px solid var(--border);
          padding-top: 24px;
        }

        .detail {
          display: flex;
          flex-direction: column;
          gap: 4px;
          color: inherit;
        }

        .detail:hover {
          color: inherit;
        }

        .detail:hover .value {
          color: var(--primary);
        }

        .label {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .value {
          font-size: 16px;
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .form-panel {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 36px;
        }

        .form-header {
          margin-bottom: 28px;
        }

        .form-header h2 {
          font-size: 22px;
          margin-bottom: 6px;
        }

        .form-header p {
          font-size: 12px;
          color: var(--text-muted);
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .field label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .submit {
          width: 100%;
          margin-top: 4px;
        }

        .success {
          padding: 48px 12px;
          text-align: center;
        }

        .success .mono {
          color: var(--primary);
          margin-bottom: 12px;
          font-size: 12px;
        }

        .success h3 {
          margin-bottom: 8px;
        }

        .success p {
          color: var(--text-secondary);
          font-size: 14px;
        }

        @media (max-width: 900px) {
          .contact-layout,
          .row {
            grid-template-columns: 1fr;
          }

          .form-panel {
            padding: 28px 20px;
          }
        }
      `}</style>
    </div>
  );
}
