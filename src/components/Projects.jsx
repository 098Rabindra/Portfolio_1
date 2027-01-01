import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, X, CheckCircle2, Sparkles, Terminal, Code2, Cpu, Globe, ArrowRight } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  /** @type {[any, Function]} */
  const [selectedProject, setSelectedProject] = useState(/** @type {any} */(null));
  const [hoveredCardId, setHoveredCardId] = useState(null);

  const projectsData = [
    {
      id: 1,
      title: 'Java  Quiz Application',
      category: 'java',
      categoryLabel: 'Java & Desktop',
      categoryIcon: <Terminal size={14} />,
      gradient: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
      image: 'images/java-swing.png',
      fallbackImage: 'images/java-swing.jpg',
      tags: ['Java Core', 'Servlet', 'Desktop App', 'JSP', 'MySQL'],
      description:
        'An interactive desktop quiz application engineered using Core Java and Servlet GUI components. Offers automated scoring algorithms, time limits per question, and custom result reporting.',
      features: [
        'Real-time timer and automatic question submission engine',
        'Custom Swing components and sleek dark window layout',
        'Multi-choice answer evaluation and randomized question bank',
        'Detailed score analysis report card with performance metrics'
      ]
    },
    {
      id: 2,
      title: 'Student Management System',
      category: 'web',
      categoryLabel: 'PHP & MySQL',
      categoryIcon: <Globe size={14} />,
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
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
      id: 3,
      title: 'Face Recognition System',
      category: 'ml',
      categoryLabel: 'Python & OpenCV',
      categoryIcon: <Cpu size={14} />,
      gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
      image: 'images/face-recognition.png',
      fallbackImage: 'images/face-recognition.jpg',
      tags: ['Python 3', 'OpenCV Vision', 'Machine Learning', 'AI Classifier'],
      description:
        'Computer vision biometric system designed to detect, recognize, and log user attendance in real-time using Python video streaming feeds and trained image classifiers.',
      features: [
        'Real-time video frame face extraction via Haar Cascade / OpenCV',
        'High accuracy face matching algorithms & feature encoding',
        'Automated attendance logging into structured database',
        'User-friendly visual overlay with real-time bounding boxes'
      ]
    },
    {
      id: 4,
      title: 'Payment Integration System',
      category: 'java',
      categoryLabel: 'Spring Boot & REST',
      categoryIcon: <Code2 size={14} />,
      gradient: 'linear-gradient(135deg, #00f2fe 0%, #00c6ff 100%)',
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
    }
  ];

  const filteredProjects =
    filter === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Featured <span>Projects</span></h2>
        <p className="section-subtitle">
          Demonstrating software development skills across Java applications, database design, and intelligent web systems.
        </p>

        {/* Animated Filter Category Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '3.5rem' }}>
          {[
            { id: 'all', label: 'All Projects', icon: <Sparkles size={15} /> },
            { id: 'java', label: 'Java / Backend', icon: <Terminal size={15} /> },
            { id: 'web', label: 'Web & MySQL', icon: <Globe size={15} /> },
            { id: 'ml', label: 'Machine Learning', icon: <Cpu size={15} /> }
          ].map((btn) => {
            const isActive = filter === btn.id;
            return (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id)}
                style={{
                  background: isActive ? 'linear-gradient(135deg, var(--primary-blue), var(--primary-cyan))' : 'rgba(255, 255, 255, 0.03)',
                  color: isActive ? '#07090e' : 'var(--text-muted)',
                  fontWeight: isActive ? 800 : 600,
                  border: isActive ? 'none' : '1px solid var(--glass-border)',
                  padding: '0.65rem 1.3rem',
                  borderRadius: '12px',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: isActive ? '0 4px 20px rgba(0, 242, 254, 0.35)' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                {btn.icon} {btn.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Projects Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          <AnimatePresence>
            {filteredProjects.map((project) => {
              const isHovered = hoveredCardId === project.id;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="glass-card"
                  style={{
                    borderRadius: '22px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    border: isHovered ? '1px solid rgba(0, 242, 254, 0.45)' : '1px solid var(--glass-border)',
                    boxShadow: isHovered ? '0 20px 40px -10px rgba(0, 242, 254, 0.2)' : 'var(--glass-shadow)'
                  }}
                  onMouseEnter={() => setHoveredCardId(project.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Glowing Top Accent Line */}
                  <div
                    style={{
                      height: '4px',
                      width: '100%',
                      background: project.gradient,
                      opacity: isHovered ? 1 : 0.7,
                      transition: 'opacity 0.3s ease'
                    }}
                  />

                  {/* Project Image Preview Container */}
                  <div style={{ position: 'relative', height: '210px', overflow: 'hidden', background: '#0b0f19' }}>
                    <img
                      src={project.image}
                      alt={project.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                        transition: 'transform 0.5s ease'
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
                        opacity: isHovered ? 1 : 0
                      }}
                    >
                      <span
                        className="btn-primary"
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
                        color: 'var(--primary-cyan)',
                        border: '1px solid rgba(0, 242, 254, 0.35)',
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
                  <div style={{ padding: '1.6rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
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
                            key={idx}
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              background: 'rgba(59, 130, 246, 0.1)',
                              color: '#93c5fd',
                              padding: '0.25rem 0.65rem',
                              borderRadius: '8px',
                              border: '1px solid rgba(59, 130, 246, 0.25)'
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
                          color: isHovered ? 'var(--primary-cyan)' : 'var(--text-main)',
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
            <div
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
                initial={{ opacity: 0, scale: 0.88, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: 20 }}
                transition={{ duration: 0.3 }}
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
                      <div key={idx} style={{ display: 'flex', alignItems: 'start', gap: '0.75rem', color: 'var(--text-main)', fontSize: '0.95rem' }}>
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
                      key={idx}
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
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Projects;
