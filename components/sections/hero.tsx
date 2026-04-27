"use client"

import { CONFIG } from "@/lib/config"

export function Hero() {
  return (
    <>
      {/* Hero-specific styles injected inline */}
      <style>{`
        .hero-section {
          padding: 24px 16px;
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: #0D3A7A;
        }

        .hero-card {
          position: relative;
          width: 100%;
          max-width: 100%;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 40px -15px rgba(0,0,0,0.15), 0 8px 32px rgba(13,58,122,0.45);
        }

        .hero-image-wrapper {
          position: relative;
          width: 100%;
          padding-top: 110%;
        }

        .hero-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }

        .hero-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 60%;
          background: linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 100%);
          pointer-events: none;
          z-index: 1;
        }

        .hero-content {
          position: absolute;
          bottom: 24px;
          left: 24px;
          right: 24px;
          color: #ffffff;
          text-align: left;
          z-index: 2;
        }

        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }

        .hero-eyebrow-line {
          display: block;
          width: 20px;
          height: 1px;
          background-color: #C9A33B;
        }

        .hero-eyebrow-text {
          font-size: 0.625rem;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #C9A33B;
          text-shadow: 0 1px 6px rgba(0,0,0,0.6);
        }

        .hero-title {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 2.2rem;
          font-weight: 700;
          line-height: 0.9;
          text-transform: uppercase;
          margin-bottom: 14px;
          text-shadow: 0 2px 10px rgba(0,0,0,0.6);
          color: #ffffff;
        }

        .hero-title-accent {
          color: #C9A33B;
        }

        .hero-title-sub {
          display: block;
          font-family: system-ui, sans-serif;
          font-size: 1rem;
          font-weight: 300;
          color: rgba(255,255,255,0.55);
          text-transform: none;
          letter-spacing: 0.05em;
          margin-top: 10px;
        }

        .hero-subtitle {
          font-size: 0.875rem;
          line-height: 1.6;
          color: rgba(255,255,255,0.80);
          margin-bottom: 20px;
          text-shadow: 0 1px 6px rgba(0,0,0,0.5);
          max-width: 320px;
        }

        .hero-cta-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .hero-cta {
          display: inline-block;
          background-color: #C9A33B;
          color: #ffffff;
          padding: 12px 28px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          text-align: center;
          box-shadow: 0 4px 16px rgba(201,163,59,0.45);
          border: none;
          transition: background-color 0.25s ease, box-shadow 0.25s ease;
        }

        .hero-cta:hover {
          background-color: #b8922e;
          box-shadow: 0 6px 20px rgba(201,163,59,0.55);
        }

        .hero-cta-secondary {
          display: inline-block;
          background-color: transparent;
          color: rgba(255,255,255,0.78);
          padding: 12px 24px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          text-align: center;
          border: 1px solid rgba(255,255,255,0.28);
          transition: border-color 0.25s ease, color 0.25s ease;
        }

        .hero-cta-secondary:hover {
          border-color: rgba(201,163,59,0.6);
          color: #C9A33B;
        }

        .hero-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 14px;
        }

        .hero-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #C9A33B;
          animation: pulse 2s infinite;
        }

        .hero-badge-label {
          font-size: 0.625rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #C9A33B;
          padding: 4px 12px;
          border: 1px solid rgba(201,163,59,0.45);
          border-radius: 9999px;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        /* ── Desktop (≥ 1024px) ── */
        @media (min-width: 1024px) {
          .hero-section {
            padding: 60px 40px;
          }

          .hero-card {
            max-width: 1000px;
            border-radius: 32px;
          }

          .hero-image-wrapper {
            padding-top: 56.25%; /* 16:9 */
          }

          .hero-overlay {
            height: 50%;
            background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 100%);
          }

          /* Also add left-side gradient for desktop text readability */
          .hero-overlay-left {
            position: absolute;
            top: 0;
            left: 0;
            width: 55%;
            height: 100%;
            background: linear-gradient(to right, rgba(5,18,45,0.70) 0%, transparent 100%);
            pointer-events: none;
            z-index: 1;
          }

          .hero-content {
            bottom: 40px;
            left: 48px;
            right: auto;
            max-width: 50%;
          }

          .hero-title {
            font-size: 3rem;
          }

          .hero-title-sub {
            font-size: 1.2rem;
          }

          .hero-subtitle {
            font-size: 1.05rem;
          }

          .hero-eyebrow-text {
            font-size: 0.688rem;
          }
        }

        /* ── Large desktop (≥ 1440px) ── */
        @media (min-width: 1440px) {
          .hero-title {
            font-size: 3.5rem;
          }
        }
      `}</style>

      <section id="hero" className="hero-section">
        <div className="hero-card">
          <div className="hero-image-wrapper">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CONFIG.fotoHero}
              alt={`${CONFIG.nome} — Nutricionista especialista em TEA e TDAH`}
              className="hero-image"
            />
            {/* Bottom gradient overlay — localizado */}
            <div className="hero-overlay" />
            {/* Left gradient overlay — desktop only (hidden on mobile via opacity) */}
            <div className="hero-overlay-left" />
          </div>

          {/* Text content — anchored bottom-left over the image */}
          <div className="hero-content">
            {/* Vagas abertas badge */}
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              <span className="hero-badge-label">Vagas Abertas</span>
            </div>

            {/* Eyebrow */}
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-line" />
              <span className="hero-eyebrow-text">Especialista em TEA &amp; TDAH</span>
            </div>

            {/* Main title */}
            <h1 className="hero-title">
              Autismo<br />
              <span className="hero-title-accent">&amp; Nutrição</span>
              <span className="hero-title-sub">Da Teoria à Prática</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle">
              Atendimento especializado em Autismo, TDAH, seletividade alimentar
              e suplementação individualizada para famílias atípicas.
            </p>

            {/* CTAs */}
            <div className="hero-cta-row">
              <a
                href={CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta"
              >
                Agendar Consulta
              </a>
              <a href="#sobre" className="hero-cta-secondary">
                Saiba mais
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
