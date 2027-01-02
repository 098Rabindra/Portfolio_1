import React, { useState, useEffect } from 'react';
import { Clock, Menu, X, Code2 } from 'lucide-react';

const Navbar = ({ activeSection = 'home', setActiveSection = () => {} }) => {
  const [time, setTime] = useState('');
  const [mobileTime, setMobileTime] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        })
      );
      setMobileTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        })
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Projects', id: 'projects' },
    { name: 'Skills', id: 'skills' },
    { name: 'Certificates', id: 'certificates' },
    { name: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (id = 'home') => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        maxWidth: '100vw',
        overflowX: 'clip',
        zIndex: 1000,
        transition: 'all 0.3s ease',
        background: isScrolled ? 'rgba(7, 9, 14, 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
        padding: isScrolled ? '0.85rem 0' : '1.25rem 0'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            textDecoration: 'none',
            color: '#fff',
            fontWeight: 800,
            fontSize: '1.25rem',
            letterSpacing: '-0.02em'
          }}
        >
          <div
            className="navbar-logo-box"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--primary-blue), var(--primary-cyan))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#07090e'
            }}
          >
            <Code2 className="navbar-code-logo" size={22} strokeWidth={2.5} />
          </div>
          <span>
            Rabindra<span className="logo-dev" style={{ color: 'var(--primary-cyan)' }}>.dev</span>
          </span>
        </a>

        {/* Timezone Display Widget */}
        <div
          className="timezone-widget"
          style={{
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-code)',
            width: '150px',
            justifyContent: 'center',
            flexShrink: 0,
            gap: '0.35rem',
            padding: '0.4rem 0.65rem'
          }}
        >
          <Clock size={14} style={{ color: 'var(--primary-cyan)' }} />
          <span className="desktop-time">{time || '00:00:00 AM'}</span>
          <span className="mobile-time">{mobileTime || '00:00 AM'}</span>
          <span className="timezone-label" style={{ fontSize: '0.7rem', opacity: 0.6 }}>IST</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                style={{
                  background: isActive ? 'rgba(0, 242, 254, 0.1)' : 'transparent',
                  color: isActive ? 'var(--primary-cyan)' : 'var(--text-muted)',
                  border: isActive ? '1px solid rgba(0, 242, 254, 0.25)' : '1px solid transparent',
                  padding: '0.45rem 0.9rem',
                  borderRadius: '10px',
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              >
                {link.name}
              </button>
            );
          })}
        </nav>

        {/* Mobile Toggle Button */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--glass-border)',
            color: 'var(--text-main)',
            padding: '0.5rem',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'none'
          }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          style={{
            background: 'rgba(7, 9, 14, 0.95)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--glass-border)',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                background: activeSection === link.id ? 'rgba(0, 242, 254, 0.15)' : 'transparent',
                color: activeSection === link.id ? 'var(--primary-cyan)' : 'var(--text-main)',
                border: 'none',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                textAlign: 'left',
                fontWeight: 600,
                fontSize: '1rem',
                cursor: 'pointer'
              }}
            >
              {link.name}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
          .mobile-time { display: inline !important; }
          .desktop-time,
          .timezone-label { display: none !important; }
          .logo-dev { display: none !important; }
          .navbar-code-logo {
            width: 17px !important;
            height: 17px !important;
          }
          .navbar-logo-box {
            width: 32px !important;
            height: 32px !important;
            border-radius: 8px !important;
          }
          .timezone-widget {
            width: 108px !important;
            padding: 0.4rem 0.55rem !important;
            justify-content: center !important;
            gap: 0.35rem !important;
          }
          .mobile-time {
            display: inline-block !important;
            width: 78px;
            text-align: center;
            font-variant-numeric: tabular-nums;
            white-space: nowrap;
          }
        }

        @media (min-width: 901px) {
          .mobile-time { display: none !important; }
          .desktop-time {
            display: inline-block !important;
            white-space: nowrap;
            font-variant-numeric: tabular-nums;
          }
        }

        @media (max-width: 600px) {
          header .container {
            width: 100% !important;
          }
          header .container {
            padding-left: 0.8rem !important;
            padding-right: 0.8rem !important;
          }
          header a[href="#home"] {
            gap: 0.45rem !important;
            font-size: 1.05rem !important;
          }
          header .navbar-logo-box {
            width: 30px !important;
            height: 30px !important;
            border-radius: 8px !important;
          }
          header .timezone-widget {
            width: 102px !important;
            padding: 0.35rem 0.45rem !important;
            gap: 0.25rem !important;
            font-size: 0.72rem !important;
          }
          header .mobile-time {
            width: 70px !important;
          }
          header .mobile-toggle {
            padding: 0.42rem !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
