import React from 'react';
import { motion } from 'framer-motion';
import { Database, Code2, Globe, Cpu, ArrowUpRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Database size={32} />,
      title: 'SQL & Database Developer',
      subtitle: 'Oracle SQL • MySQL • Query Optimization',
      description:
        'I design, normalize, and optimize database schemas to guarantee data integrity, fast query response times, and seamless data processing pipelines.',
      color: '#f87171',
      badge: 'Database Focus'
    },
    {
      icon: <Code2 size={32} />,
      title: 'Java Backend Developer',
      subtitle: 'Core Java • OOP • Spring Principles',
      description:
        'Building scalable, high-concurrency backend services and business logic with emphasis on modular architecture, clean code standards, and maintainability.',
      color: '#38bdf8',
      badge: 'Core Specialty'
    },
    {
      icon: <Globe size={32} />,
      title: 'Modern Web Developer',
      subtitle: 'React • JavaScript • HTML5/CSS3',
      description:
        'Crafting responsive, high-performance web applications with glassmorphic designs, modern interactive elements, and fluid animations.',
      color: '#4ade80',
      badge: 'Full Stack'
    },
    {
      icon: <Cpu size={32} />,
      title: 'API & Software Solutions',
      subtitle: 'RESTful APIs • System Logic • Debugging',
      description:
        'Designing secure REST APIs, handling data transformations, and integrating custom third-party services into reliable software workflows.',
      color: '#a78bfa',
      badge: 'System Design'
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
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card"
              style={{
                padding: '2rem',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Decorative Accent Glow */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '4px',
                  background: `linear-gradient(90deg, ${service.color}, transparent)`
                }}
              />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '14px',
                      background: `rgba(255, 255, 255, 0.04)`,
                      border: '1px solid var(--glass-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: service.color
                    }}
                  >
                    {service.icon}
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: service.color,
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

                <div style={{ fontSize: '0.85rem', color: 'var(--primary-cyan)', fontFamily: 'var(--font-code)', marginBottom: '1rem' }}>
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
    </section>
  );
};

export default Services;
