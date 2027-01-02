import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, X, CheckCircle2, Sparkles, Code2, Globe, ArrowRight } from 'lucide-react';

const Projects = () => {
  /** @type {[any, Function]} */
  const [selectedProject, setSelectedProject] = useState(/** @type {any} */(null));
  const [hoveredCardId, setHoveredCardId] = useState(null);

  const projectsData = [
    {
      id: 2,
      title: 'Student Management System',
      category: 'web',
      categoryLabel: 'PHP & MySQL',
      categoryIcon: <Globe size={14} />,
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
      accentColor: '#8b5cf6',
      accentRgb: '139, 92, 246',
      image: 'images/student-management.png',
      fallbackImage: 'images/student-management.jpg',
      tags: ['PHP 8', 'MySQL Database', 'CRUD Portal', 'Web Security'],
      description:
        'A full-featured web portal designed for educational institutions to streamline student registration, grade tracking, course enrollment, and relational database query executions.',
      features: [
        'Complete CRUD functionality for student & faculty profiles',
        'Normalized MySQL database schema with foreign key constraints',
        'Admin dashboard with real-time search, filters, and records export',
        'Session security, password hashing, and role-based access views'
      ]
    },
    {
      id: 4,
      title: 'Payment Integration System',
      category: 'java',
      categoryLabel: 'Spring Boot & REST',
      categoryIcon: <Code2 size={14} />,
      gradient: 'linear-gradient(135deg, #00f2fe 0%, #00c6ff 100%)',
      accentColor: '#00f2fe',
      accentRgb: '0, 242, 254',
      image: 'images/payment-integration-system.png',
      fallbackImage: 'images/payment-integration-system.png',
      tags: ['Java 17', 'Spring Boot', 'REST APIs', 'Payment Gateway'],
      description:
        'Secure backend payment integration service providing RESTful endpoints for transaction initialization, status verification, webhooks, and audit logs.',
      features: [
        'RESTful API architecture built with Spring Boot framework',
        'Integration with third-party payment gateway endpoints',
        'Transaction logging and automated error handling pipeline',
        'Encrypted token authentication for secure payload handling'
      ]
    },
    {
      id: 5,
      title: 'Tomato Tracker Project',
      category: 'java',
      categoryLabel: 'Java & Spring Boot',
      categoryIcon: <Code2 size={14} />,
      gradient: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)',
      accentColor: '#f97316',
      accentRgb: '249, 115, 22',
      image: 'images/tomato-tracker-project.png',
      fallbackImage: 'images/tomato-tracker-project.png',
      tags: ['Java 25', 'Spring Boot 4.2.1', 'PostgreSQL', 'Redis', 'RabbitMQ', 'JWT'],
      description:
        'A production-oriented restaurant order and live delivery tracking backend built with Spring Boot, PostgreSQL, Redis GEO, RabbitMQ, SSE, JWT security, and payment webhook safeguards.',
      features: [
        'Spring MVC, Spring Security, Spring Data JPA, and stateless JWT role/ownership authorization',
        'PostgreSQL durable business data with H2 for automated tests',
        'Redis GEO and heartbeat tracking with an in-memory alternative for tests/local runs',
        'RabbitMQ async dispatch with a non-durable in-memory queue alternative',
        'SSE live updates with initial snapshot plus status, payment, assignment, and location events',
        'Customer-scoped Idempotency-Key and unique database constraint for order idempotency',
        'Pessimistic row locks, conditional updates, and optimistic entity versions for concurrency',
        'HMAC-SHA256 raw-byte payment verification, timestamp tolerance, constant-time comparison, and unique webhook event IDs',
        'Frontend source is not present in this repository checkout',
        'H2 and in-memory adapters do not demonstrate production throughput or service behavior'
      ]
    },
    {
      id: 6,
      title: 'Password Vault & Credential Management System',
      category: 'java',
      categoryLabel: 'Infosys Springboard 7.0 • React & Spring Boot',
      categoryIcon: <Code2 size={14} />,
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)',
      accentColor: '#06b6d4',
      accentRgb: '6, 182, 212',
      image: 'images/Password-Vault.jpg',
      fallbackImage: 'images/Password-Vault.jpg',
      tags: ['React.js', 'Spring Boot', 'JWT', 'MFA', 'Docker', 'Cloud'],
      description:
        'A full-stack React.js and Spring Boot application for securely storing, organizing, managing, generating, sharing, and monitoring credentials through encrypted vaults.',
      features: [
        'Secure authentication and multi-factor authentication workflows',
        'Encrypted password storage and credential management',
        'Password generation and password strength analysis',
        'Secure credential sharing with permission management',
        'Security monitoring and suspicious activity detection',
        'Password health and security monitoring analytics dashboards',
        'Audit logging and threat monitoring',
        'Personal password management, enterprise credential storage, and team collaboration support',
        'Docker and cloud deployment',
        'Developed and deployed a secure password vault and credential management platform'
      ]
    }
  ];

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Featured <span>Projects</span></h2>
        <p className="section-subtitle">
          Demonstrating software development skills across Java applications, database design, and intelligent web systems.
        </p>

        {/* Interactive Projects Grid */}
        <div className="project-grid">
          <AnimatePresence>
            {projectsData.map((project, index) => {
              const isHovered = hoveredCardId === project.id;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: index % 2 ? 28 : -28, x: index % 2 ? 18 : -18, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{
                    x: [0, 4, 0, -4, 0],
                    y: [-8, -12, -8, -4, -8],
                    rotate: [0, 0.35, 0, -0.35, 0],
                    transition: {
                      duration: 2.4,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }
                  }}
                  transition={{ duration: 0.35 }}
                  className="glass-card project-card"
                  style={{
                    borderRadius: '22px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    border: isHovered ? '1px solid var(--card-accent)' : '1px solid var(--glass-border)',
                    boxShadow: isHovered ? '0 20px 40px -10px rgba(var(--card-rgb), 0.28)' : 'var(--glass-shadow)',
                    '--card-accent': project.accentColor,
                    '--card-rgb': project.accentRgb
                  }}
                  onMouseEnter={() => setHoveredCardId(project.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="project-round-glow" aria-hidden="true" />
                  {/* Glowing Top Accent Line */}
                  <div
                    className="project-hover-overlay"
                    style={{
                      height: '4px',
                      width: '100%',
                      background: project.gradient,
                      opacity: isHovered ? 1 : 0.7,
                      transition: 'opacity 0.3s ease'
                    }}
                  />

                  {/* Project Image Preview Container */}
                  <div className="project-image-frame" style={{ position: 'relative', overflow: 'hidden', background: '#0b0f19' }}>
                    <img
                      src={project.image}
                      alt={project.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                        transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
                      }}
                      onError={(ev) => {
                        const img = ev.currentTarget;
                        img.onerror = null;
                        img.src = project.fallbackImage;
                      }}
                    />

                    {/* Animated Glass Overlay on Hover */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: isHovered ? 'rgba(7, 9, 14, 0.65)' : 'rgba(7, 9, 14, 0.2)',
                        backdropFilter: isHovered ? 'blur(4px)' : 'none',
                        transition: 'all 0.35s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: isHovered ? 1 : 0,
                        padding: '1.5rem'
                      }}
                    >
                      <span
                        className="btn-primary project-explore-button"
                        style={{
                          fontSize: '0.85rem',
                          padding: '0.55rem 1.1rem',
                          boxShadow: '0 0 20px rgba(0, 242, 254, 0.5)'
                        }}
                      >
                        <Sparkles size={16} /> Explore Architecture
                      </span>
                    </div>

                    {/* Glowing Category Badge Pill */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '14px',
                        right: '14px',
                        background: 'rgba(7, 9, 14, 0.85)',
                        backdropFilter: 'blur(10px)',
                        padding: '0.35rem 0.8rem',
                        borderRadius: '9999px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: 'var(--card-accent)',
                        border: '1px solid rgba(var(--card-rgb), 0.45)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)'
                      }}
                    >
                      {project.categoryIcon} {project.categoryLabel}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="project-card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff', marginBottom: '0.6rem', lineHeight: 1.3 }}>
                        {project.title}
                      </h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                        {project.description.length > 95
                          ? `${project.description.substring(0, 95)}...`
                          : project.description}
                      </p>
                    </div>

                    {/* Tech Tags */}
                    <div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.25rem' }}>
                        {project.tags.map((tag, idx) => (
                          <span
                            key={tag}
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              background: 'rgba(59, 130, 246, 0.1)',
                              color: 'var(--card-accent)',
                              padding: '0.25rem 0.65rem',
                              borderRadius: '8px',
                              border: '1px solid rgba(var(--card-rgb), 0.35)'
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Link */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          paddingTop: '0.9rem',
                          borderTop: '1px solid var(--glass-border)',
                          color: isHovered ? 'var(--card-accent)' : 'var(--text-main)',
                          fontSize: '0.88rem',
                          fontWeight: 700,
                          transition: 'color 0.25s ease'
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          View Details & Features
                        </span>
                        <ArrowRight size={16} style={{ transform: isHovered ? 'translateX(4px)' : 'none', transition: 'transform 0.25s ease' }} />
                      </div>
                      <style>{`
                        #projects {
                          overflow-x: clip;
                        }
                        #projects .project-grid {
                          display: grid;
                          width: 100%;
                          min-width: 0;
                          grid-template-columns: repeat(3, minmax(0, 1fr));
                          column-gap: 1.25rem;
                          row-gap: 2.25rem;
                          align-items: stretch;
                        }
                        #projects .project-card {
                          box-sizing: border-box;
                          width: 100%;
                          min-width: 0;
                          max-width: 100%;
                          min-height: 590px;
                          transform-origin: center bottom;
                          will-change: transform;
                        }
                        #projects .project-round-glow {
                          position: absolute;
                          inset: 0;
                          border-radius: 22px;
                          padding: 2px;
                          pointer-events: none;
                          z-index: 4;
                          opacity: 0;
                          background: conic-gradient(
                            from 0deg,
                            transparent 0deg,
                            transparent 55deg,
                            rgba(var(--card-rgb), 0.15) 95deg,
                            var(--card-accent) 140deg,
                            rgba(var(--card-rgb), 0.15) 185deg,
                            transparent 230deg,
                            transparent 360deg
                          );
                          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
                          -webkit-mask-composite: xor;
                          mask-composite: exclude;
                          transition: opacity 0.35s ease;
                        }
                        #projects .project-card:hover .project-round-glow {
                          opacity: 1;
                          animation: project-round-spin 2.1s linear infinite;
                        }
                        @keyframes project-round-spin {
                          from { transform: rotate(0deg); }
                          to { transform: rotate(360deg); }
                        }
                        #projects .project-image-frame {
                          width: 100%;
                          min-width: 0;
                          height: 220px;
                          flex: 0 0 220px;
                        }
                        #projects .project-card-body {
                          width: 100%;
                          min-width: 0;
                          padding: clamp(1.35rem, 2vw, 1.75rem);
                        }
                        #projects .project-hover-overlay {
                          transition: opacity 0.38s ease, background 0.38s ease, backdrop-filter 0.38s ease !important;
                        }
                        #projects .project-explore-button {
                          margin: 0.75rem;
                          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s ease, background 0.32s ease !important;
                        }
                        #projects .project-card:hover .project-explore-button {
                          transform: translateY(-3px) scale(1.02);
                          box-shadow: 0 10px 28px rgba(var(--card-rgb), 0.48) !important;
                        }
                        #projects .project-card:hover .project-image-frame img {
                          transform: scale(1.09) !important;
                        }
                        #projects .project-card:hover .project-image-frame {
                          box-shadow: inset 0 -30px 45px rgba(0, 0, 0, 0.18);
                        }
                        @media (max-width: 1050px) {
                          #projects .project-grid {
                            grid-template-columns: repeat(2, minmax(0, 1fr));
                            column-gap: 1.35rem;
                            row-gap: 1.75rem;
                          }
                        }
                        @media (max-width: 680px) {
                          #projects .project-grid {
                            grid-template-columns: 1fr;
                            column-gap: 1.15rem;
                            row-gap: 1.65rem;
                          }
                          #projects .project-card {
                            min-height: 0;
                          }
                          #projects .project-image-frame {
                            height: clamp(190px, 58vw, 230px);
                            flex-basis: clamp(190px, 58vw, 230px);
                          }
                        }
                        #projects .project-card {
                          --card-accent: #00f2fe;
                          --card-rgb: 0, 242, 254;
                        }
                        #projects .project-card::before,
                        #projects .project-card::after {
                          content: '';
                          position: absolute;
                          pointer-events: none;
                          z-index: 2;
                        }
                        #projects .project-card::before {
                          inset: 0;
                          background: radial-gradient(circle at 85% 12%, rgba(var(--card-rgb), 0.18), transparent 36%);
                          opacity: 0;
                          transition: opacity 0.35s ease;
                        }
                        #projects .project-card::after {
                          top: 0;
                          left: -55%;
                          width: 45%;
                          height: 100%;
                          background: linear-gradient(90deg, transparent, rgba(var(--card-rgb), 0.14), transparent);
                          transform: skewX(-15deg);
                          transition: left 0.65s ease;
                        }
                        #projects .project-card:hover::before { opacity: 1; }
                        #projects .project-card:hover::after { left: 115%; }
                        #projects .project-card:hover {
                          border-color: var(--card-accent) !important;
                          box-shadow: 0 24px 55px -16px rgba(var(--card-rgb), 0.42), 0 0 24px rgba(var(--card-rgb), 0.12) !important;
                        }
                      `}</style>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Enhanced Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              role="button"
              tabIndex={0}
              aria-label="Close project details"
              initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
              exit={{
                opacity: 0,
                backdropFilter: 'blur(0px)',
                transition: { duration: 0.32, ease: 'easeIn' }
              }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '5rem 1.5rem 1.5rem 1.5rem',
                background: 'rgba(0, 0, 0, 0.9)',
                backdropFilter: 'blur(20px)'
              }}
              onClick={() => setSelectedProject(null)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') setSelectedProject(null);
              }}
            >
              {/* Top Right Floating Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                style={{
                  position: 'fixed',
                  top: '1.5rem',
                  right: '2rem',
                  background: 'rgba(0, 242, 254, 0.15)',
                  border: '1px solid var(--primary-cyan)',
                  color: 'var(--primary-cyan)',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 10000,
                  boxShadow: '0 0 20px rgba(0, 242, 254, 0.4)',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)';
                  e.currentTarget.style.background = 'var(--primary-cyan)';
                  e.currentTarget.style.color = '#000';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.background = 'rgba(0, 242, 254, 0.15)';
                  e.currentTarget.style.color = 'var(--primary-cyan)';
                }}
              >
                <X size={26} strokeWidth={2.5} />
              </button>

              <motion.div
                initial={{ opacity: 0, scale: 0.72, y: 90, rotateX: 12, filter: 'blur(12px)' }}
                animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                exit={{
                  opacity: 0,
                  scale: 0.82,
                  y: 65,
                  rotateX: -10,
                  filter: 'blur(10px)',
                  transition: { duration: 0.38, ease: [0.55, 0, 1, 0.45] }
                }}
                transition={{ type: 'spring', stiffness: 270, damping: 24, mass: 0.8 }}
                className="glass-card"
                style={{
                  width: '100%',
                  maxWidth: '700px',
                  maxHeight: '82vh',
                  overflowY: 'auto',
                  borderRadius: '24px',
                  padding: '2.2rem',
                  position: 'relative',
                  border: '1px solid rgba(0, 242, 254, 0.3)',
                  boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)'
                }}
                onClick={(ev) => ev.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  style={{
                    position: 'absolute',
                    top: '1.25rem',
                    right: '1.25rem',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid var(--glass-border)',
                    color: '#fff',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--primary-cyan)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--glass-border)')}
                >
                  <X size={20} />
                </button>

                {/* Modal Header */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <span className="badge" style={{ marginBottom: '0.6rem' }}>
                    <Layers size={14} /> {selectedProject.categoryLabel}
                  </span>
                  <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', lineHeight: 1.25 }}>
                    {selectedProject.title}
                  </h2>
                </div>

                {/* Modal Image Frame */}
                <div style={{ borderRadius: '18px', overflow: 'hidden', marginBottom: '1.5rem', height: '260px', border: '1px solid var(--glass-border)' }}>
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(ev) => {
                      const img = ev.currentTarget;
                      img.onerror = null;
                      img.src = selectedProject.fallbackImage;
                    }}
                  />
                </div>

                {/* Description */}
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '1.8rem', fontSize: '1rem' }}>
                  {selectedProject.description}
                </p>

                {/* Key Features */}
                <div style={{ marginBottom: '1.8rem' }}>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Sparkles size={18} style={{ color: 'var(--primary-cyan)' }} /> Key Implementation Highlights:
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {selectedProject.features.map((feat, idx) => (
                      <div key={feat} style={{ display: 'flex', alignItems: 'start', gap: '0.75rem', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                        <CheckCircle2 size={18} style={{ color: 'var(--primary-cyan)', flexShrink: 0, marginTop: '3px' }} />
                        <span style={{ lineHeight: 1.5 }}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                  {selectedProject.tags.map((t, idx) => (
                    <span
                      key={t}
                      style={{
                        background: 'rgba(0, 242, 254, 0.1)',
                        color: 'var(--primary-cyan)',
                        border: '1px solid rgba(0, 242, 254, 0.3)',
                        padding: '0.35rem 0.85rem',
                        borderRadius: '10px',
                        fontSize: '0.82rem',
                        fontWeight: 700
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href="#contact" onClick={() => setSelectedProject(null)} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Inquire About Code & Implementation Details <ArrowRight size={18} />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Projects;
