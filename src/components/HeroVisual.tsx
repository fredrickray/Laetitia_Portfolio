'use client';

export default function HeroVisual() {
  return (
    <div className="visual" aria-hidden="true">
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      <div className="panel panel-main">
        <div className="panel-top">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="mono label">experience.map</span>
        </div>
        <div className="stack">
          <div className="row active">
            <span className="mono">01</span>
            <div>
              <strong>UI / UX</strong>
              <p>Wireframes · Prototypes · Feedback</p>
            </div>
          </div>
          <div className="row">
            <span className="mono">02</span>
            <div>
              <strong>Web Build</strong>
              <p>HTML · CSS · JS · PHP · MySQL</p>
            </div>
          </div>
          <div className="row">
            <span className="mono">03</span>
            <div>
              <strong>Story & Growth</strong>
              <p>Content · Community · Brand</p>
            </div>
          </div>
        </div>
      </div>
      <div className="panel panel-float">
        <p className="mono">LN</p>
        <span>Design to delivery</span>
      </div>

      <style jsx>{`
        .visual {
          position: relative;
          min-height: 380px;
          display: grid;
          place-items: center;
        }

        .glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(28px);
          pointer-events: none;
        }

        .glow-a {
          width: 220px;
          height: 220px;
          background: var(--primary-soft);
          top: 8%;
          right: 8%;
          animation: float-soft 7s ease-in-out infinite;
        }

        .glow-b {
          width: 180px;
          height: 180px;
          background: var(--accent-soft);
          bottom: 10%;
          left: 6%;
          animation: float-soft 8s ease-in-out infinite reverse;
        }

        .panel {
          position: relative;
          border: 1px solid var(--border);
          background: color-mix(in srgb, var(--bg-card) 88%, transparent);
          backdrop-filter: blur(10px);
          border-radius: var(--radius);
          box-shadow: var(--shadow-card);
        }

        .panel-main {
          width: min(100%, 420px);
          padding: 18px;
          animation: fade-up 0.9s ease both;
        }

        .panel-top {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 18px;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--border);
        }

        .dot:nth-child(1) {
          background: #e28a8a;
        }
        .dot:nth-child(2) {
          background: #e0c07a;
        }
        .dot:nth-child(3) {
          background: #8ec9a4;
        }

        .label {
          margin-left: auto;
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.08em;
        }

        .stack {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .row {
          display: grid;
          grid-template-columns: 36px 1fr;
          gap: 12px;
          padding: 14px;
          border-radius: var(--radius-sm);
          border: 1px solid transparent;
          background: var(--bg-secondary);
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .row.active {
          border-color: var(--border-hover);
          background: var(--primary-soft);
        }

        .row:hover {
          transform: translateX(4px);
          border-color: var(--border-hover);
        }

        .row .mono {
          font-size: 12px;
          color: var(--primary);
          padding-top: 2px;
        }

        .row strong {
          display: block;
          font-size: 15px;
          margin-bottom: 2px;
        }

        .row p {
          font-size: 12px;
          color: var(--text-muted);
        }

        .panel-float {
          position: absolute;
          right: 0;
          bottom: 18px;
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          animation: float-soft 6s ease-in-out infinite;
        }

        .panel-float .mono {
          font-size: 18px;
          color: var(--primary);
          font-weight: 600;
        }

        .panel-float span {
          font-size: 12px;
          color: var(--text-secondary);
        }

        @media (max-width: 960px) {
          .visual {
            min-height: 320px;
          }

          .panel-float {
            right: 8px;
          }
        }
      `}</style>
    </div>
  );
}
