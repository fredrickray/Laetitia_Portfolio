'use client';

import { useEffect } from 'react';
import { profile } from '@/data/profile';

const RESUME_URL = '/resume.pdf';
const RESUME_FILENAME = 'Laetitia_Ngaji_Resume.pdf';

type ResumeModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="resume-modal" role="presentation">
      <button
        type="button"
        className="resume-backdrop"
        aria-label="Close resume preview"
        onClick={onClose}
      />

      <div
        className="resume-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
      >
        <header className="resume-header">
          <div>
            <p className="resume-eyebrow mono">PREVIEW</p>
            <h2 id="resume-modal-title">{profile.name} — Resume</h2>
          </div>

          <div className="resume-actions">
            <a
              href={RESUME_URL}
              download={RESUME_FILENAME}
              className="btn btn-primary resume-download"
            >
              Download
            </a>
            <button type="button" className="resume-close" onClick={onClose} aria-label="Close">
              ✕
            </button>
          </div>
        </header>

        <div className="resume-body">
          <iframe
            src={`${RESUME_URL}#toolbar=0&navpanes=0`}
            title={`${profile.name} resume preview`}
            className="resume-frame"
          />
          <p className="resume-fallback mono">
            Can&apos;t see the preview?{' '}
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
              Open PDF in a new tab
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        .resume-modal {
          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          animation: fadeIn 0.2s ease;
        }

        .resume-backdrop {
          position: absolute;
          inset: 0;
          border: none;
          padding: 0;
          background: rgba(20, 14, 18, 0.68);
          backdrop-filter: blur(6px);
          cursor: pointer;
        }

        .resume-dialog {
          position: relative;
          z-index: 1;
          width: min(920px, 100%);
          height: min(88vh, 960px);
          display: flex;
          flex-direction: column;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          box-shadow: var(--shadow-card);
          overflow: hidden;
          animation: slideUp 0.28s ease;
        }

        .resume-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 20px;
          border-bottom: 1px solid var(--border);
          background: var(--bg-secondary);
          flex-shrink: 0;
        }

        .resume-eyebrow {
          font-size: 10px;
          letter-spacing: 1.6px;
          color: var(--primary);
          margin-bottom: 4px;
        }

        .resume-header h2 {
          font-size: 16px;
          font-weight: 600;
        }

        .resume-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .resume-download {
          padding: 10px 16px;
          font-size: 13px;
        }

        .resume-close {
          width: 40px;
          height: 40px;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--text-secondary);
          cursor: pointer;
        }

        .resume-close:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .resume-body {
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
        }

        .resume-frame {
          flex: 1;
          width: 100%;
          border: none;
          background: #fff;
        }

        .resume-fallback {
          padding: 10px 16px;
          font-size: 11px;
          color: var(--text-muted);
          border-top: 1px solid var(--border);
          text-align: center;
        }

        .resume-fallback :global(a) {
          color: var(--primary);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
