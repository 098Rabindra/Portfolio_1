import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail, Sparkles, CheckCircle2 } from 'lucide-react';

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

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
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
  }, [displayText, isDeleting, currentRoleIndex]);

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
            A passionate Software & Backend Developer specializing in building high-performance Java applications, designing robust database architectures, and engineering clean, modern web experiences.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
            <a href="Resume.pdf" download className="btn-primary">
              <Download size={18} /> Download CV
            </a>
            <a href="#projects" className="btn-secondary">
              View Work <ArrowRight size={18} />
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-social" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Connect:
            </span>
            <div className="hero-social-icons" style={{ display: 'flex', gap: '0.75rem' }}>
              {[
                { icon: <SocialIcon type="LinkedIn" />, href: 'https://www.linkedin.com/in/rabindra-dakua', label: 'LinkedIn' },
                { icon: <SocialIcon type="GitHub" />, href: 'https://github.com/098Rabindra', label: 'GitHub' },
                { icon: <SocialIcon type="Facebook" />, href: 'https://www.facebook.com', label: 'Facebook' },
                { icon: <SocialIcon type="YouTube" />, href: 'https://www.youtube.com/', label: 'YouTube' },
                { icon: <Mail size={18} />, href: 'mailto:dakuarabindra2001@gmail.com', label: 'Email' }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--glass-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-muted)',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--primary-cyan)';
                    e.currentTarget.style.color = 'var(--primary-cyan)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--glass-border)';
                    e.currentTarget.style.color = 'var(--text-muted)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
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
            className="glass-card"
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
            <div style={{ padding: '1rem 1.25rem', minHeight: '130px', color: '#e2e8f0', lineHeight: 1.6 }}>
              {activeTerminalTab === 'whoami' && (
                <div>
                  <div style={{ color: 'var(--primary-cyan)' }}>$ cat developer.json</div>
                  <div style={{ color: 'var(--text-muted)' }}>&#123;</div>
                  <div style={{ paddingLeft: '1rem' }}>
                    <span style={{ color: '#93c5fd' }}>"name"</span>: <span style={{ color: '#fde047' }}>"Rabindra Dakua"</span>,<br />
                    <span style={{ color: '#93c5fd' }}>"role"</span>: <span style={{ color: '#fde047' }}>"Backend & Java Developer"</span>,<br />
                    <span style={{ color: '#93c5fd' }}>"education"</span>: <span style={{ color: '#fde047' }}>"Master of Computer Applications"</span><br />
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

      <style>{`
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
        }
      `}</style>
    </section>
  );
};

export default Hero;
