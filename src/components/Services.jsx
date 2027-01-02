import React from 'react';
import { motion } from 'framer-motion';
import { Database, Globe, ArrowUpRight } from 'lucide-react';

const JavaLogo = () => (
  <svg width="38" height="38" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M25 7c-5 5-5 9 0 13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M35 5c-6 6-6 10 0 15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M45 8c-4 4-4 7 0 11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M14 25h34l-3 18c-1 6-6 10-12 10h-4c-6 0-11-4-12-10l-3-18z" fill="currentColor" fillOpacity=".16" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    <path d="M48 29h4c7 0 8 10 2 13-2 1-5 1-7 0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M17 31c8 4 23 4 28 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <text x="31" y="59" fill="currentColor" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="800" textAnchor="middle" letterSpacing=".5">JAVA</text>
  </svg>
);

const Services = () => {
  const services = [
    {
      icon: <Database size={32} />,
      title: 'SQL & Database Developer',
      subtitle: 'Oracle SQL • MySQL • Query Optimization',
      description:
        'I design, normalize, and optimize database schemas to guarantee data integrity, fast query response times, and seamless data processing pipelines.',
      color: '#f87171',
      hoverColor: '#fb923c',
      animationColor: '#f472b6',
      badge: 'Database Focus'
    },
    {
      icon: <JavaLogo />,
      title: 'Java Backend Developer',
      subtitle: 'Core Java • OOP • Spring Principles',
      description:
        'Building scalable, high-concurrency backend services and business logic with emphasis on modular architecture, clean code standards, and maintainability.',
      color: '#38bdf8',
      hoverColor: '#a78bfa',
      animationColor: '#00f2fe',
      badge: 'Core Specialty'
    },
    {
      icon: <Globe size={32} />,
      title: 'Modern Web Developer',
      subtitle: 'React • JavaScript • HTML5/CSS3',
      description:
        'Crafting responsive, high-performance web applications with glassmorphic designs, modern interactive elements, and fluid animations.',
      color: '#4ade80',
      hoverColor: '#facc15',
      animationColor: '#bef264',
      badge: 'Full Stack'
    }
  ];

  return (
    <section id="services" className="section-padding">
      <div className="container">
        <h2 className="section-title">My <span>Services & Capabilities</span></h2>
        <p className="section-subtitle">
          Delivering robust software solutions from backend database engineering to modern interactive web applications.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card service-card"
              whileHover={{ y: -8 }}
              style={{
                padding: '2rem',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                '--card-color': service.color,
                '--card-hover-color': service.hoverColor,
                '--card-animation-color': service.animationColor
              }}
            >
              {/* Decorative Accent Glow */}
              <div
                className="service-accent"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '4px',
                  background: `linear-gradient(90deg, var(--card-color), transparent)`
                }}
              />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div
                    className="service-icon"
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '14px',
                      background: `rgba(255, 255, 255, 0.04)`,
                      border: '1px solid var(--glass-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--card-color)'
                    }}
                  >
                    {service.icon}
                  </div>
                  <span
                    className="service-badge"
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--card-color)',
                      background: 'rgba(255, 255, 255, 0.04)',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '9999px',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    {service.badge}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', marginBottom: '0.4rem' }}>
                  {service.title}
                </h3>

                <div className="service-subtitle" style={{ fontSize: '0.85rem', color: 'var(--card-color)', fontFamily: 'var(--font-code)', marginBottom: '1rem' }}>
                  {service.subtitle}
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  {service.description}
                </p>
              </div>

              <a
                href="#contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--text-main)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = service.color)}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-main)')}
              >
                Discuss Project <ArrowUpRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes service-card-glow {
          0%, 100% {
            box-shadow: 0 10px 30px color-mix(in srgb, var(--card-animation-color) 16%, transparent), 0 0 14px color-mix(in srgb, var(--card-animation-color) 10%, transparent);
          }
          50% {
            box-shadow: 0 16px 42px color-mix(in srgb, var(--card-animation-color) 38%, transparent), 0 0 28px color-mix(in srgb, var(--card-animation-color) 24%, transparent);
          }
        }
        @keyframes service-accent-sweep {
          0% { transform: translateX(-130%); }
          55%, 100% { transform: translateX(130%); }
        }
        @keyframes service-icon-pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 rgba(0, 242, 254, 0); }
          50% { transform: scale(1.08); box-shadow: 0 0 24px color-mix(in srgb, var(--card-animation-color) 32%, transparent); }
        }
        #services .service-card {
          transition: border-color 0.35s ease, box-shadow 0.35s ease;
        }
        #services .service-card:hover {
          border-color: var(--card-hover-color) !important;
          animation: service-card-glow 1.8s ease-in-out infinite;
        }
        #services .service-card:hover .service-accent {
          background: linear-gradient(90deg, var(--card-hover-color), transparent) !important;
        }
        #services .service-card:hover .service-icon,
        #services .service-card:hover .service-badge,
        #services .service-card:hover .service-subtitle {
          color: var(--card-hover-color) !important;
        }
        #services .service-accent {
          overflow: hidden;
        }
        #services .service-accent::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, var(--card-animation-color), transparent);
          transform: translateX(-130%);
          opacity: 0;
        }
        #services .service-card:hover .service-accent::after {
          opacity: 1;
          animation: service-accent-sweep 1.8s ease-in-out infinite;
        }
        #services .service-card:hover .service-icon {
          animation: service-icon-pulse 1.6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Services;
