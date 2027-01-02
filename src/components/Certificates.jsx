import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ZoomIn, X } from 'lucide-react';

const Certificates = () => {
  /** @type {[any, Function]} */
  const [selectedCert, setSelectedCert] = useState(/** @type {any} */ (null));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const certificates = [
    {
      id: 1,
      title: 'Java Programming',
      organization: 'CodeSoft Corporation',
      date: 'Certified Developer',
      image: 'images/certificate1.jpg',
      accentColor: '#00f2fe',
      accentRgb: '0, 242, 254',
      description: 'Comprehensive certification in Java core syntax, Object-Oriented Programming (OOP), exception handling, multi-threading, and file IO.'
    },
    {
      id: 3,
      title: 'SQL (Basic)',
      organization: 'HackerRank',
      date: 'Skill Verified',
      image: 'images/certificate2.png',
      accentColor: '#8b5cf6',
      accentRgb: '139, 92, 246',
      description: 'Certified expertise in complex SQL queries, relational joins, aggregation, schema design, and database data manipulation language (DML).'
    },
    {
      id: 4,
      title: 'Password Vault & Credential Management System',
      organization: 'Infosys Springboard',
      date: 'Project Completion',
      image: 'images/certificate3.jpg',
      accentColor: '#f97316',
      accentRgb: '249, 115, 22',
      description: 'Completed the mandatory project for the Password Vault & Credential Management System under the Infosys Springboard program.'
    },
    {
      id: 5,
      title: 'Google for Bharat Challenge',
      organization: 'Sattva / Google',
      date: 'Certificate of Participation',
      image: 'images/certificate4.jpg',
      accentColor: '#22c55e',
      accentRgb: '34, 197, 94',
      description: 'Participated in the Google for Bharat Challenge conducted by Sattva Human.'
    }
  ];

  return (
    <section id="certificates" className="section-padding">
      <div className="container">
        <h2 className="section-title">My <span>Certificates</span></h2>
        <p className="section-subtitle">
          Verified certifications validating expertise in Java development, database management, and software engineering.
        </p>

        <div className="certificate-grid">
          {certificates.map((cert, index) => {
            const hoverMotion = [
              { y: -10, scale: 1.012 },
              { y: -8, rotate: 0.35, scale: 1.008 },
              { y: -11, rotate: -0.35, scale: 1.012 },
              { y: -9, scale: 1.015 }
            ][index % 4];
            return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: index % 2 ? 26 : -26, x: index % 2 ? 16 : -16, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              whileHover={hoverMotion}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card cert-card"
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                '--card-accent': cert.accentColor,
                '--card-rgb': cert.accentRgb
              }}
              onClick={() => setSelectedCert(cert)}
            >
              <div style={{ height: '4px', width: '100%', background: `linear-gradient(90deg, var(--card-accent), transparent)` }} />

              {/* Image Container */}
              <div style={{ position: 'relative', height: '200px', background: '#0b0f19', overflow: 'hidden' }}>
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="cert-image"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease'
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.4)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    gap: '0.5rem',
                    fontWeight: 700
                  }}
                  className="cert-overlay"
                >
                  <ZoomIn size={24} /> Zoom Certificate
                </div>
              </div>

              {/* Info Container */}
              <div className="certificate-card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--card-accent)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                    <Award size={16} /> {cert.organization}
                  </div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
                    {cert.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                    {cert.description}
                  </p>
                </div>

                <div style={{ marginTop: '1.2rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{cert.date}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--card-accent)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    View <ZoomIn size={14} />
                  </span>
                </div>
              </div>
            </motion.div>
            );
          })}
        </div>

        {/* Certificate Zoom Lightbox Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              role="button"
              tabIndex={0}
              aria-label="Close certificate preview"
              initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              animate={{ opacity: 1, backdropFilter: 'blur(16px)' }}
              exit={{
                opacity: 0,
                backdropFilter: 'blur(0px)',
                transition: { duration: 0.28, ease: 'easeIn' }
              }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
                background: 'rgba(0, 0, 0, 0.88)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)'
              }}
              onClick={() => setSelectedCert(null)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') setSelectedCert(null);
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.76, y: 70, rotate: -2, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: 0, filter: 'blur(0px)' }}
                exit={{
                  opacity: 0,
                  scale: 0.78,
                  y: 55,
                  rotate: 2,
                  filter: 'blur(9px)',
                  transition: { duration: 0.34, ease: [0.55, 0, 1, 0.45] }
                }}
                transition={{ type: 'spring', stiffness: 290, damping: 22, mass: 0.72 }}
                className="glass-card"
                style={{
                  width: '100%',
                  maxWidth: '680px',
                  maxHeight: '88vh',
                  overflowY: 'auto',
                  borderRadius: '20px',
                  padding: '1.75rem 1.5rem 1.5rem 1.5rem',
                  position: 'relative',
                  border: '1px solid rgba(0, 242, 254, 0.4)',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85), 0 0 30px rgba(0, 242, 254, 0.15)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button (Cross Symbol) inside Modal Box */}
                <button
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close modal"
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(0, 242, 254, 0.12)',
                    border: '1px solid var(--primary-cyan)',
                    color: 'var(--primary-cyan)',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 10,
                    boxShadow: '0 0 12px rgba(0, 242, 254, 0.3)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                    e.currentTarget.style.background = 'var(--primary-cyan)';
                    e.currentTarget.style.color = '#07090e';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.background = 'rgba(0, 242, 254, 0.12)';
                    e.currentTarget.style.color = 'var(--primary-cyan)';
                  }}
                >
                  <X size={22} strokeWidth={2.5} />
                </button>

                {/* Modal Header */}
                <div style={{ textAlign: 'center', marginBottom: '1rem', paddingRight: '2rem', paddingLeft: '2rem' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-cyan)', fontSize: '0.8rem', fontWeight: 700 }}>
                    <Award size={15} /> Verified Certification
                  </div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', marginTop: '0.1rem', marginBottom: '0.2rem' }}>
                    {selectedCert.title}
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Issued by <strong style={{ color: '#fff' }}>{selectedCert.organization}</strong>
                  </p>
                </div>

                {/* Certificate Image Frame - Compact Sizing */}
                <div
                  style={{
                    width: '100%',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    border: '1px solid var(--glass-border)',
                    boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
                    background: '#05070c',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    style={{
                      width: '100%',
                      maxHeight: '350px',
                      objectFit: 'contain',
                      display: 'block'
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
      <style>{`
        #certificates .certificate-grid {
          display: grid;
          width: 100%;
          min-width: 0;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          column-gap: 1.5rem;
          row-gap: 2.25rem;
          align-items: stretch;
          margin-top: 0.25rem;
          margin-bottom: 0.25rem;
        }
        #certificates .cert-card {
          box-sizing: border-box;
          width: 100%;
          min-width: 0;
          max-width: 100%;
          min-height: 470px;
          height: 100%;
        }
        #certificates .certificate-card-body {
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
          padding: 1.5rem;
        }
        @media (max-width: 1050px) {
          #certificates .certificate-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: 1.35rem;
            row-gap: 1.75rem;
          }
        }
        @media (max-width: 680px) {
          #certificates .certificate-grid {
            grid-template-columns: 1fr;
            column-gap: 1.15rem;
            row-gap: 1.65rem;
            margin-top: 0;
            margin-bottom: 0;
          }
          #certificates .cert-card {
            min-height: 0;
          }
          #certificates .certificate-card-body {
            padding: 1.35rem;
          }
        }
        #certificates .cert-card {
          position: relative;
          --card-accent: #00f2fe;
          --card-rgb: 0, 242, 254;
        }
        #certificates .cert-card::before,
        #certificates .cert-card::after {
          content: '';
          position: absolute;
          pointer-events: none;
          z-index: 2;
        }
        #certificates .cert-card::before {
          inset: 0;
          background: radial-gradient(circle at 15% 85%, rgba(var(--card-rgb), 0.18), transparent 38%);
          opacity: 0;
          transition: opacity 0.35s ease;
        }
        #certificates .cert-card::after {
          top: -55%;
          left: 0;
          width: 100%;
          height: 45%;
          background: linear-gradient(180deg, transparent, rgba(var(--card-rgb), 0.15), transparent);
          transition: top 0.65s ease;
        }
        #certificates .cert-card:hover::before { opacity: 1; }
        #certificates .cert-card:hover::after { top: 115%; }
        #certificates .cert-card:hover {
          border-color: var(--card-accent) !important;
          box-shadow: 0 24px 55px -16px rgba(var(--card-rgb), 0.42), 0 0 24px rgba(var(--card-rgb), 0.12) !important;
        }
        #certificates .cert-card:hover .cert-overlay { opacity: 1 !important; }
        #certificates .cert-card:hover .cert-image { transform: scale(1.07); }
      `}</style>
    </section>
  );
};

export default Certificates;
