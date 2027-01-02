import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Code, GraduationCap, Award, CheckCircle, FileText } from 'lucide-react';

const About = () => {
  const [activeTab, setActiveTab] = useState('philosophy');

  const stats = [
    { label: 'Experience', value: 'Fresher' },
    { label: 'Projects Completed', value: '4+' },
    { label: 'Certifications', value: '3+' },
    { label: 'Core Expertise', value: 'Java & SQL' }
  ];

  const handleImageError = (e) => {
    const img = e.currentTarget;
    img.onerror = null;
    img.src = 'raja1.png';
  };

  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title about-section-title">About <span>Me</span></h2>
     

        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '3.5rem', alignItems: 'center' }}>

          {/* Left Column: Picture Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ position: 'relative' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
              {/* Circular Animated Profile Frame */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ position: 'relative', width: '340px', height: '340px', maxWidth: '100%' }}
              >
                {/* Animated Rotating Gradient Aura */}
                <div className="animated-profile-ring" />

                {/* Inner Profile Image Circle */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    padding: '6px',
                    background: '#07090e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 60px rgba(0, 242, 254, 0.45)'
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      background: '#07090e'
                    }}
                  >
                    <img
                      src="pic5.png"
                      alt="Rabindra Dakua About"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center 15%'
                      }}
                      onError={handleImageError}
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Quick Stats Grid overlay */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginTop: '1.5rem'
              }}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary-cyan)' }}>{stat.value}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Bio & Interactive Tab System */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="badge" style={{ marginBottom: '1rem' }}>
              <User size={14} /> Java Developer & Backend Specialist
            </div>

            <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.2rem', lineHeight: 1.3 }}>
              MCA Student Building Efficient <span className="gradient-text">Backend Logic</span> & Seamless User Experiences
            </h3>

            <p className="about-bio" style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '1.8rem' }}>
              I am an MCA student with hands-on experience in full-cycle software development. I specialize in designing robust database schemes using Oracle SQL, writing clean object-oriented Java code, and crafting modern, responsive web interfaces.
            </p>

            {/* Interactive Tab Header */}
            <div className="about-tabs" style={{ display: 'flex', gap: '0.8rem', marginBottom: '1.2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.8rem' }}>
              {[
                { id: 'philosophy', label: 'My Philosophy', icon: <Code size={16} /> },
                { id: 'education', label: 'Education & Focus', icon: <GraduationCap size={16} /> },
                { id: 'strengths', label: 'Core Strengths', icon: <Award size={16} /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    background: activeTab === tab.id ? 'rgba(0, 242, 254, 0.12)' : 'transparent',
                    color: activeTab === tab.id ? 'var(--primary-cyan)' : 'var(--text-muted)',
                    border: activeTab === tab.id ? '1px solid rgba(0, 242, 254, 0.3)' : '1px solid transparent',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.25s ease'
                  }}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>

            {/* Interactive Tab Body */}
            <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '12px', minHeight: '140px' }}>
              {activeTab === 'philosophy' && (
                <div className="about-tab-paragraph" style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '1.05rem' }}>
                  <p>
                    I believe in writing maintainable, clean code that stands the test of time. Whether optimizing database queries for lightning-fast execution or structuring clean Spring Boot services, my goal is always simplicity, efficiency, and reliability.
                  </p>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="about-tab-paragraph" style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '1.05rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.3rem' }}>
                    Master of Computer Applications (MCA)
                  </div>
                  <p>
                    Specialization in Advanced Java Programming, Database Management Systems, Data Structures & Algorithms, and Software Engineering Principles.
                  </p>
                </div>
              )}

              {activeTab === 'strengths' && (
                <div className="about-strengths" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                  {[
                    'Object-Oriented Design',
                    'Database Schema & SQL Optimization',
                    'RESTful API Development',
                    'UI/UX Design Alignment',
                    'Problem Solving & Debugging',
                    'Agile & Team Collaboration'
                  ].map((strength, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <CheckCircle size={16} style={{ color: 'var(--primary-cyan)' }} />
                      <span>{strength}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="about-actions" style={{ marginTop: '2rem' }}>
              <a href="Resume.pdf" download className="btn-primary">
                <FileText size={18} /> View Official CV / Resume
              </a>
            </div>

          </motion.div>

        </div>
      </div>

      <style>{`
        #about .about-section-title {
          font-size: 3.4rem;
          line-height: 1.1;
          margin-bottom: 2.8rem;
        }

        #about .about-grid {
          margin-top: 1.2rem;
        }

        #about .about-section-subtitle,
        #about .about-bio,
        #about .about-tab-paragraph,
        #about .about-tab-paragraph p {
          text-align: left;
          font-size: 1.05rem;
        }

        @media (max-width: 900px) {
          #about .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem;
            text-align: center;
          }
          #about .about-section-subtitle,
          #about .about-bio,
          #about .about-tab-paragraph,
          #about .about-tab-paragraph p {
            margin-left: 0;
            margin-right: 0;
          }
          #about .about-tabs {
            flex-wrap: wrap;
            justify-content: center;
          }
          #about .about-actions {
            display: flex;
            justify-content: center;
          }
        }

        @media (max-width: 600px) {
          #about .about-section-title {
            font-size: 2.7rem;
            margin-bottom: 2rem;
          }
          #about .about-grid {
            margin-top: 0.4rem;
          }
          #about .about-strengths {
            grid-template-columns: 1fr !important;
            text-align: left;
          }
          #about .about-tabs button {
            flex: 1 1 140px;
            justify-content: center;
          }
          #about .about-actions .btn-primary {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
