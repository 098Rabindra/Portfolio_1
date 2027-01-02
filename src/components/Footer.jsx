import React from 'react';
import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Certificates', id: 'certificates' },
    { name: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(0, 242, 254, 0.15)',
        background: 'linear-gradient(180deg, rgba(7, 9, 14, 0.95) 0%, rgba(5, 7, 11, 0.99) 100%)',
        padding: '3rem 1.5rem 2rem 1.5rem',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Upper Main Footer Grid */}
        <div
          className="footer-main-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '2.5rem',
            paddingBottom: '2.5rem'
          }}
        >
          {/* Brand & Description */}
          <div className="footer-brand-column">
            <div className="footer-brand-row" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, var(--primary-blue), var(--primary-cyan))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#07090e'
                }}
              >
                <Code2 size={20} strokeWidth={2.5} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.25rem', color: '#fff' }}>
                Rabindra<span style={{ color: 'var(--primary-cyan)' }}> Dakua</span>
              </span>
            </div>
            <p className="footer-description" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.65, maxWidth: '340px', textAlign: 'left', margin: 0, overflowWrap: 'normal', wordBreak: 'normal' }}>
              Full Stack Java Developer & Web Engineer. Passionate about crafting robust backend applications and sleek, high-performance <br />web experiences.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>
              Quick Navigation
            </h4>
            <div className="footer-navigation-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem 1.2rem', maxWidth: '260px' }}>
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    padding: 0,
                    textAlign: 'left',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--primary-cyan)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="footer-connect-column">
            <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>
              Connect With Me
            </h4>
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <a
                href="https://github.com/098Rabindra/Portfolio_1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary-cyan)';
                  e.currentTarget.style.background = 'rgba(0, 242, 254, 0.15)';
                  e.currentTarget.style.color = 'var(--primary-cyan)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Github size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary-cyan)';
                  e.currentTarget.style.background = 'rgba(0, 242, 254, 0.15)';
                  e.currentTarget.style.color = 'var(--primary-cyan)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:contact@rabindra.dev"
                aria-label="Email"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary-cyan)';
                  e.currentTarget.style.background = 'rgba(0, 242, 254, 0.15)';
                  e.currentTarget.style.color = 'var(--primary-cyan)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)', marginBottom: '1.5rem' }} />

        {/* Bottom Bar */}
        <div
          className="footer-bottom-bar"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem'
          }}
        >
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>
            © {new Date().getFullYear()} Rabindra Dakua. All Rights Reserved.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>
              Engineered with React & Framer Motion
            </span>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              aria-label="Back to Top"
              style={{
                background: 'rgba(0, 242, 254, 0.1)',
                border: '1px solid var(--primary-cyan)',
                color: 'var(--primary-cyan)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 0 12px rgba(0, 242, 254, 0.2)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--primary-cyan)';
                e.currentTarget.style.background = 'var(--primary-cyan)';
                e.currentTarget.style.color = '#07090e';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 242, 254, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--primary-cyan)';
                e.currentTarget.style.background = 'rgba(0, 242, 254, 0.1)';
                e.currentTarget.style.color = 'var(--primary-cyan)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 0 12px rgba(0, 242, 254, 0.2)';
              }}
            >
              <ArrowUp size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 600px) {
          footer {
            padding: 2.5rem 1.1rem 1.5rem !important;
          }
          footer .footer-main-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding-bottom: 2rem !important;
          }
          footer .footer-brand-row {
            gap: 0.55rem !important;
          }
          footer .footer-brand-row > span {
            font-size: 1.05rem !important;
          }
          footer .footer-description {
            max-width: 100% !important;
            font-size: 0.86rem !important;
            line-height: 1.55 !important;
          }
          footer .footer-description br {
            display: none;
          }
          footer .footer-navigation-grid {
            max-width: 100% !important;
            gap: 0.55rem 1.2rem !important;
          }
          footer .footer-connect-column > div:last-child {
            gap: 0.65rem !important;
          }
          footer .footer-connect-column > div:last-child > a {
            width: 38px !important;
            height: 38px !important;
          }
          footer .footer-bottom-bar {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1rem !important;
          }
          footer .footer-bottom-bar > div {
            width: 100% !important;
            justify-content: space-between !important;
          }
          footer .footer-bottom-bar p {
            font-size: 0.78rem !important;
          }
          footer .footer-bottom-bar span {
            font-size: 0.76rem !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
