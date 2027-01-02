import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

const SocialIcon = ({ type }) => {
  const commonProps = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': true
  };

  if (type === 'LinkedIn') {
    return (
      <svg {...commonProps}>
        <circle cx="4" cy="4" r="2" />
        <rect x="2" y="9" width="4" height="12" />
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      </svg>
    );
  }

  if (type === 'GitHub') {
    return (
      <svg {...commonProps}>
        <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49v-1.89c-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.64-1.36-2.22-.26-4.56-1.14-4.56-5.03 0-1.11.39-2.02 1.03-2.73-.1-.26-.45-1.29.1-2.69 0 0 .84-.28 2.75 1.04A9.3 9.3 0 0 1 12 7.64c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.04 2.75-1.04.55 1.4.2 2.43.1 2.69.64.71 1.03 1.62 1.03 2.73 0 3.9-2.34 4.77-4.57 5.02.36.32.68.94.68 1.89v2.8c0 .27.18.59.69.49A10.14 10.14 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
      </svg>
    );
  }

  if (type === 'Facebook') {
    return (
      <svg {...commonProps}>
        <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9c0-.55.45-1 1-1z" />
      </svg>
    );
  }

  if (type === 'Twitter') {
    return (
      <svg {...commonProps}>
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.24 4.24 0 0 0 1.88-2.34 8.5 8.5 0 0 1-2.71 1.04 4.25 4.25 0 0 0-7.35 2.91c0 .33.04.66.11.97A12.06 12.06 0 0 1 3.16 4.8a4.25 4.25 0 0 0 1.32 5.68 4.23 4.23 0 0 1-1.93-.53v.05a4.25 4.25 0 0 0 3.41 4.17 4.25 4.25 0 0 1-1.92.07 4.26 4.26 0 0 0 3.97 2.95A8.53 8.53 0 0 1 2.73 19.1c-.35 0-.69-.02-1.03-.06A12.04 12.04 0 0 0 8.22 21c7.84 0 12.13-6.49 12.13-12.13v-.55A8.7 8.7 0 0 0 22.46 6z" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z" />
      <path d="M9.6 15.6V8.4L15.8 12l-6.2 3.6z" fill="#07090e" />
    </svg>
  );
};

const Hero = () => {
  const roles = ["Backend Developer", "Java Full Stack Developer", "Java Developer"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTerminalTab, setActiveTerminalTab] = useState('whoami');
  const [selectedSocial, setSelectedSocial] = useState(null);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 900px)').matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 900px)');
    const handleChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const currentRole = isMobile ? 'Java Developer' : roles[currentRoleIndex];
    let timer = null;

    if (!isDeleting && displayText !== currentRole) {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      }, 100);
    } else if (!isDeleting && displayText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText !== '') {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      }, 50);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [displayText, isDeleting, currentRoleIndex, isMobile]);

  useEffect(() => {
    if (!selectedSocial) return;

    const handleEscape = (event) => {
      if (event.key === 'Escape') setSelectedSocial(null);
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [selectedSocial]);

  const handleAvatarError = (e) => {
    const img = e.currentTarget;
    img.onerror = null;
    img.src = 'pic5.png';
  };

  return (
    <section id="home" className="section-padding" style={{ paddingTop: '8.5rem', position: 'relative', overflow: 'hidden' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3.5rem', alignItems: 'center' }}>

        {/* Left Column: Greeting & Bio */}
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="badge hero-badge" style={{ marginBottom: '1.2rem' }}>
            <Sparkles size={14} /> Available for Developer Roles
          </div>

          <h3 style={{ fontSize: '1.25rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.4rem' }}>
            Hello, It's Me
          </h3>

          <h1 className="hero-name" style={{ fontSize: '3.2rem', fontWeight: 800, lineHeight: 1.15, marginBottom: '0.8rem' }}>
            Rabindra <span className="gradient-text">Dakua</span>
          </h1>

          <h2 className="hero-role" style={{ fontSize: '1.6rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '1.2rem', height: '2.2rem' }}>
            And I'm a <span style={{ color: 'var(--primary-cyan)', fontFamily: 'var(--font-code)' }}>{displayText}</span>
            <span style={{ animation: 'pulseGlow 1s infinite', color: 'var(--primary-cyan)' }}>|</span>
          </h2>

          <p className="hero-paragraph" style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem', maxWidth: '540px' }}>
            I’m a passionate Software & Backend Developer with hands-on experience as a fresher. I specialize in building high-performance Java applications, designing robust database architectures, and creating clean, modern web experiences. My expertise includes developing dynamic websites, architecting reliable backend systems, and ensuring seamless server-side functionality.
          </p>

          {/* Social Links */}
          <div className="hero-social" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.8rem' }}>
            <div className="hero-social-icons" style={{ display: 'flex', gap: '0.95rem' }}>
              {[
                { icon: <SocialIcon type="Facebook" />, href: 'https://www.facebook.com', label: 'Facebook' },
                { icon: <SocialIcon type="LinkedIn" />, href: 'https://www.linkedin.com/in/rabindra-dakua', label: 'LinkedIn' },
                { icon: <SocialIcon type="Twitter" />, href: 'https://twitter.com/', label: 'Twitter' },
                { icon: <SocialIcon type="YouTube" />, href: 'https://www.youtube.com/', label: 'YouTube' },
              ].map((social, index) => (
                <motion.button
                  key={social.label}
                  type="button"
                  onClick={() => setSelectedSocial(social)}
                  aria-label={social.label}
                  className="hero-social-circle"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'rgba(0, 242, 254, 0.06)',
                    border: '2px solid var(--primary-cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary-cyan)',
                    textDecoration: 'none',
                    boxShadow: '0 0 14px rgba(0, 242, 254, 0.18)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  animate={{
                    y: [0, -5, 0],
                    scale: [1, 1.06, 1],
                    boxShadow: [
                      '0 0 14px rgba(0, 242, 254, 0.18)',
                      '0 0 24px rgba(0, 242, 254, 0.38)',
                      '0 0 14px rgba(0, 242, 254, 0.18)'
                    ]
                  }}
                  transition={{
                    y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: index * 0.18 },
                    scale: { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: index * 0.18 },
                    boxShadow: { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.12 }
                  }}
                  whileHover={{ y: -7, scale: 1.1, rotate: [0, -5, 5, 0] }}
                  whileTap={{ scale: 0.94 }}
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
          </div>

          {/* More About Me */}
          <motion.a
            href="#about"
            className="hero-about-button"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.7rem',
              minWidth: '250px',
              height: '58px',
              borderRadius: '999px',
              background: 'linear-gradient(90deg, #00f2fe, #00c6ff)',
              color: '#061319',
              fontWeight: 800,
              fontSize: '1.05rem',
              letterSpacing: '0.04em',
              textDecoration: 'none',
              boxShadow: '0 0 24px rgba(0, 242, 254, 0.35)',
              position: 'relative',
              overflow: 'hidden'
            }}
            animate={{
              y: [0, -3, 0],
              scale: [1, 1.015, 1],
              boxShadow: [
                '0 0 20px rgba(0, 242, 254, 0.28)',
                '0 0 38px rgba(0, 242, 254, 0.52)',
                '0 0 20px rgba(0, 242, 254, 0.28)'
              ]
            }}
            transition={{
              y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
              scale: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
              boxShadow: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
            }}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.55) 50%, transparent 65%)',
                transform: 'translateX(-130%)',
                animation: 'hero-button-shimmer 2.8s ease-in-out infinite'
              }}
            />
            More About Me <ArrowRight size={20} />
          </motion.a>
        </motion.div>

        {/* Right Column: Glowing Profile + Interactive Code Terminal */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}
        >
          {/* Profile Circle Frame */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'relative', width: '380px', height: '380px', maxWidth: '100%' }}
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
                  src="raja1.png"
                  alt="Rabindra Dakua"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 15%'
                  }}
                  onError={handleAvatarError}
                />
              </div>
            </div>

            {/* Experience Floating Badge */}
            <div
              className="glass-card hero-profile-badge"
              style={{
                position: 'absolute',
                bottom: '0px',
                right: '-15px',
                zIndex: 2,
                padding: '0.65rem 1.2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                borderRadius: '14px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
              }}
            >
              <div style={{ background: 'rgba(0, 242, 254, 0.15)', color: 'var(--primary-cyan)', padding: '6px', borderRadius: '8px' }}>
                <CheckCircle2 size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#fff' }}>Fresher</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Java Developer</div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Code Terminal Widget */}
          <div
            className="glass-card hero-terminal"
            style={{
              width: '100%',
              maxWidth: '460px',
              borderRadius: '14px',
              overflow: 'hidden',
              fontFamily: 'var(--font-code)',
              fontSize: '0.85rem'
            }}
          >
            {/* Terminal Header */}
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                padding: '0.6rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ff5f56' }} />
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ffbd2e' }} />
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#27c93f' }} />
              </div>

              {/* Terminal Tabs */}
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['whoami', 'skills', 'status'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTerminalTab(tab)}
                    style={{
                      background: activeTerminalTab === tab ? 'rgba(0, 242, 254, 0.15)' : 'transparent',
                      color: activeTerminalTab === tab ? 'var(--primary-cyan)' : 'var(--text-muted)',
                      border: 'none',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.75rem'
                    }}
                  >
                    {tab}.sh
                  </button>
                ))}
              </div>
            </div>

            {/* Terminal Content */}
            <div className="hero-terminal-content" style={{ padding: '1rem 1.25rem', minHeight: '130px', color: '#e2e8f0', lineHeight: 1.6 }}>
              {activeTerminalTab === 'whoami' && (
                <div>
                  <div style={{ color: 'var(--primary-cyan)' }}>$ cat developer.json</div>
                  <div style={{ color: 'var(--text-muted)' }}>&#123;</div>
                  <div className="hero-terminal-json" style={{ paddingLeft: '1rem' }}>
                    <div className="hero-terminal-json-row">
                      <span style={{ color: '#93c5fd' }}>"name"</span>: <span style={{ color: '#fde047' }}>"Rabindra Dakua"</span>,
                    </div>
                    <div className="hero-terminal-json-row">
                      <span style={{ color: '#93c5fd' }}>"role"</span>: <span style={{ color: '#fde047' }}>"Backend & Java Developer"</span>,
                    </div>
                    <div className="hero-terminal-json-row">
                      <span style={{ color: '#93c5fd' }}>"education"</span>: <span style={{ color: '#fde047' }}>"Master of Computer Applications"</span>
                    </div>
                  </div>
                  <div style={{ color: 'var(--text-muted)' }}>&#125;</div>
                </div>
              )}

              {activeTerminalTab === 'skills' && (
                <div>
                  <div style={{ color: 'var(--primary-cyan)' }}>$ echo $TECH_STACK</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
                    {['Java', 'Spring Boot', 'Oracle SQL', 'JavaScript', 'HTML5/CSS3', 'Python', 'Git', 'REST APIs'].map((item) => (
                      <span key={item} style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#93c5fd', padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTerminalTab === 'status' && (
                <div>
                  <div style={{ color: 'var(--primary-cyan)' }}>$ systemctl status developer</div>
                  <div style={{ color: '#4ade80', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.3rem' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80' }} />
                    <span>Active: running (ready for hire)</span>
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.4rem' }}>
                    Location: India | Relocation: Flexible<br />
                    Focus: Microservices, Clean Code & Database Systems
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

      </div>

      {selectedSocial && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedSocial(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.2rem',
            background: 'rgba(2, 8, 12, 0.86)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.65, y: 30, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 17 }}
            onClick={(event) => event.stopPropagation()}
            style={{
              width: 'min(92vw, 430px)',
              padding: '1.2rem',
              borderRadius: '24px',
              background: '#071116',
              border: '1px solid rgba(0, 242, 254, 0.45)',
              boxShadow: '0 0 55px rgba(0, 242, 254, 0.35)',
              textAlign: 'center',
              position: 'relative'
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedSocial(null)}
              aria-label="Close image preview"
              style={{
                position: 'absolute',
                top: '0.7rem',
                right: '0.7rem',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                border: '1px solid rgba(0, 242, 254, 0.45)',
                background: '#071116',
                color: '#00f2fe',
                fontSize: '1.35rem',
                cursor: 'pointer',
                zIndex: 2
              }}
            >
              ×
            </button>
            <motion.img
              src="raja1.png"
              alt="Rabindra Dakua"
              onError={handleAvatarError}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.03, 1], opacity: 1 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              style={{
                width: '100%',
                aspectRatio: '1',
                objectFit: 'cover',
                objectPosition: 'center 15%',
                borderRadius: '18px',
                border: '2px solid #00f2fe',
                boxShadow: '0 0 28px rgba(0, 242, 254, 0.32)'
              }}
            />
            <div style={{ marginTop: '1rem', color: '#fff', fontWeight: 800, fontSize: '1.15rem' }}>
              Rabindra Dakua
            </div>
            <a
              href={selectedSocial.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ marginTop: '1rem', justifyContent: 'center', width: '100%' }}
            >
              Open {selectedSocial.label}
            </a>
          </motion.div>
        </motion.div>
      )}

      <style>{`
        .hero-social-circle::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: linear-gradient(135deg, #00f2fe, #00a8ff);
          transform: scale(0);
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 0;
        }
        .hero-social-circle:hover::before,
        .hero-social-circle:focus-visible::before,
        .hero-social-circle:active::before {
          transform: scale(1);
        }
        .hero-social-circle:hover,
        .hero-social-circle:focus-visible,
        .hero-social-circle:active {
          color: #061319 !important;
          border-color: transparent !important;
          transition: color 0.25s ease, border-color 0.25s ease;
        }
        .hero-social-circle svg {
          position: relative;
          z-index: 1;
        }

        @keyframes hero-button-shimmer {
          0% { transform: translateX(-130%); }
          55%, 100% { transform: translateX(130%); }
        }

        #home .hero-terminal-json-row {
          display: block;
          margin-bottom: 0;
        }

        @media (max-width: 960px) {
          #home .container {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          #home p { margin-left: auto; margin-right: auto; }
          #home .hero-paragraph {
            text-align: left;
            font-size: 1.05rem;
          }
          #home .btn-primary, #home .btn-secondary { justify-content: center; width: 100%; }
          #home .hero-badge {
            max-width: 100%;
            white-space: normal;
            text-align: center;
          }
          #home .hero-name {
            font-size: 2.7rem;
            overflow-wrap: anywhere;
          }
          #home .hero-role {
            height: auto !important;
            min-height: 2.2rem;
            line-height: 1.35;
            overflow-wrap: anywhere;
          }
          #home .hero-social {
            flex-wrap: wrap;
            justify-content: center;
          }
          #home .hero-social-icons {
            flex-wrap: wrap;
            justify-content: center;
          }
          #home .hero-profile-badge {
            right: 0 !important;
            max-width: calc(100% - 1rem);
          }
        }

        @media (max-width: 600px) {
          #home {
            padding-top: 7rem !important;
          }
          #home .container {
            padding-left: 1.1rem;
            padding-right: 1.1rem;
          }
          #home .hero-name {
            font-size: 2.1rem;
          }
          #home .hero-role {
            font-size: 1.15rem;
            min-height: 3.1rem;
          }
          #home .hero-badge {
            font-size: 0.72rem;
          }
          #home .hero-terminal {
            width: calc(100vw - 2.2rem) !important;
            max-width: 100% !important;
            font-size: 0.68rem !important;
          }
          #home .hero-terminal-content {
            padding: 0.85rem 0.75rem !important;
            line-height: 1.45 !important;
            overflow-wrap: anywhere !important;
            word-break: break-word !important;
          }
          #home .hero-terminal-json {
            padding-left: 0.45rem !important;
            overflow-wrap: anywhere !important;
            word-break: break-word !important;
          }
          #home .hero-terminal-json-row {
            display: grid !important;
            grid-template-columns: 1fr !important;
            margin-bottom: 0.35rem;
          }
          #home .hero-terminal button {
            padding: 0.18rem 0.45rem !important;
            font-size: 0.65rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
