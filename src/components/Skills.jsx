import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Cpu, Layout, Terminal, Sparkles } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const techSkills = [
    { name: 'Java', level: 95, color: '#5382a1', category: 'backend', icon: <Terminal size={18} /> },
    { name: 'Oracle SQL', level: 85, color: '#f80000', category: 'database', icon: <Database size={18} /> },
    { name: 'MySQL', level: 80, color: '#4479a1', category: 'database', icon: <Database size={18} /> },
    { name: 'HTML5', level: 90, color: '#f06529', category: 'frontend', icon: <Layout size={18} /> },
    { name: 'CSS3', level: 85, color: '#2965f1', category: 'frontend', icon: <Layout size={18} /> },
    { name: 'JavaScript', level: 80, color: '#f7df1e', category: 'frontend', icon: <Code size={18} /> },
    { name: 'Python', level: 40, color: '#3776ab', category: 'backend', icon: <Cpu size={18} /> }
  ];

  const softSkills = [
    { name: 'Creativity', percent: 90, color: '#00eeff' },
    { name: 'Communication', percent: 85, color: '#ff0077' },
    { name: 'Problem Solving', percent: 80, color: '#00ff88' },
    { name: 'Teamwork', percent: 95, color: '#ff9900' }
  ];

  const javaFrameworks = [
    { name: 'Hibernate', level: 40, color: '#bcae91' },
    { name: 'Spring Boot', level: 70, color: '#6db33f' }
  ];

  const filteredTech =
    activeCategory === 'all'
      ? techSkills
      : techSkills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <h2 className="section-title">Expertise & <span>Skills</span></h2>
        <p className="section-subtitle">
          Comprehensive technical capabilities and professional strengths powering my developer workflow.
        </p>

        {/* Category Filters */}
        <div className="skills-filter" style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', marginBottom: '3rem' }}>
          {[
            { id: 'all', label: 'All Technologies' },
            { id: 'backend', label: 'Backend & Java' },
            { id: 'database', label: 'Databases & SQL' },
            { id: 'frontend', label: 'Frontend & UI' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                background: activeCategory === cat.id ? 'linear-gradient(135deg, var(--primary-blue), var(--primary-cyan))' : 'rgba(255, 255, 255, 0.04)',
                color: activeCategory === cat.id ? '#07090e' : 'var(--text-muted)',
                fontWeight: activeCategory === cat.id ? 700 : 500,
                border: activeCategory === cat.id ? 'none' : '1px solid var(--glass-border)',
                padding: '0.5rem 1.1rem',
                borderRadius: '10px',
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3rem' }}>
          
          {/* Left Column: Progress Bars */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card"
            style={{ padding: '2rem', borderRadius: '20px' }}
          >
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Code style={{ color: 'var(--primary-cyan)' }} /> Technical Proficiency
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
              {filteredTech.map((skill, index) => (
                <React.Fragment key={skill.name}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.95rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                      <span style={{ color: skill.color }}>{skill.icon}</span> {skill.name}
                    </span>
                    <span style={{ fontWeight: 700, color: 'var(--primary-cyan)', fontFamily: 'var(--font-code)' }}>
                      {skill.level}%
                    </span>
                  </div>

                  <div
                    style={{
                      height: '10px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      borderRadius: '9999px',
                      overflow: 'hidden',
                      position: 'relative'
                    }}
                  >
                    <motion.div
                      key={`${skill.name}-${activeCategory}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      style={{
                        height: '100%',
                        borderRadius: '9999px',
                        background: `linear-gradient(90deg, ${skill.color}, var(--primary-cyan))`
                      }}
                    />
                  </div>
                </div>
                {skill.name === 'Java' && (
                  <div style={{ marginTop: '-0.7rem', padding: '0.9rem 1rem', borderRadius: '12px', background: 'rgba(0, 242, 254, 0.035)', border: '1px solid rgba(0, 242, 254, 0.12)' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--primary-cyan)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.8rem' }}>
                      Java Framework
                    </div>
                    {javaFrameworks.map((framework, frameworkIndex) => (
                      <div key={framework.name} style={{ marginBottom: frameworkIndex === javaFrameworks.length - 1 ? 0 : '0.75rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.85rem' }}>
                          <span style={{ fontWeight: 600 }}>{framework.name}</span>
                          <span style={{ color: 'var(--primary-cyan)', fontFamily: 'var(--font-code)', fontWeight: 700 }}>{framework.level}%</span>
                        </div>
                        <div style={{ height: '7px', background: 'rgba(255,255,255,0.06)', borderRadius: '9999px', overflow: 'hidden' }}>
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${framework.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: frameworkIndex * 0.12 }}
                            style={{ height: '100%', borderRadius: '9999px', background: `linear-gradient(90deg, ${framework.color}, var(--primary-cyan))` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Radial Soft Skill Meters */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card"
            style={{ padding: '2rem', borderRadius: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Sparkles style={{ color: 'var(--primary-cyan)' }} /> Professional Strengths
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', textAlign: 'left', justifyItems: 'start' }}>
              {softSkills.map((skill, index) => {
                const radius = 40;
                const circumference = 2 * Math.PI * radius;
                const strokeDashoffset = circumference - (skill.percent / 100) * circumference;

                return (
                  <div key={skill.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <div style={{ position: 'relative', width: '100px', height: '100px' }}>
                      <svg
                        width="100"
                        height="100"
                        viewBox="0 0 100 100"
                        role="img"
                        aria-label={`${skill.name} proficiency: ${skill.percent}%`}
                      >
                        <circle
                          cx="50"
                          cy="50"
                          r={radius}
                          stroke="rgba(255, 255, 255, 0.08)"
                          strokeWidth="8"
                          fill="transparent"
                        />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r={radius}
                          stroke={skill.color}
                          strokeWidth="8"
                          fill="transparent"
                          strokeDasharray={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          whileInView={{ strokeDashoffset: strokeDashoffset }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: index * 0.1 }}
                          strokeLinecap="round"
                          transform="rotate(-90 50 50)"
                        />
                      </svg>
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1rem',
                          fontWeight: 800,
                          fontFamily: 'var(--font-code)',
                          color: '#fff'
                        }}
                      >
                        {skill.percent}%
                      </div>
                    </div>

                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)', marginTop: '0.6rem', paddingLeft: '0.35rem' }}>
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #skills .container > div { grid-template-columns: 1fr !important; }
        }

        @media (max-width: 600px) {
          #skills .container > div.skills-filter {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 0.75rem;
          }
          #skills .skills-filter button {
            width: 100%;
            min-height: 3.3rem;
            padding: 0.65rem 0.45rem;
            font-size: 0.82rem;
            line-height: 1.25;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
