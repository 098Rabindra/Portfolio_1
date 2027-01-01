import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Linkedin, Github, Facebook, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger confetti fireworks
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <h2 className="section-title">Contact <span>Me</span></h2>
        <p className="section-subtitle">
          Have a project idea, job opportunity, or tech discussion? Let's connect and build something awesome together!
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '3rem', alignItems: 'start' }}>
          
          {/* Left Column: Contact Details & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="badge" style={{ marginBottom: '1.2rem' }}>
              <Sparkles size={14} /> Open for Developer Opportunities
            </div>

            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', marginBottom: '1rem', lineHeight: 1.3 }}>
              Let's Talk About Your Next <span className="gradient-text">Java or Web Project</span>
            </h3>

            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '2rem', fontSize: '1rem' }}>
              I'm a passionate Java & Backend Developer. Feel free to reach out via the contact form or directly through email and phone.
            </p>

            {/* Info Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
              <div className="glass-card" style={{ padding: '1.1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', borderRadius: '14px' }}>
                <div style={{ background: 'rgba(0, 242, 254, 0.15)', color: 'var(--primary-cyan)', padding: '0.6rem', borderRadius: '10px' }}>
                  <Mail size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Email Address</div>
                  <a href="mailto:dakuarabindra2001@gmail.com" style={{ color: '#fff', fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem' }}>
                    dakuarabindra2001@gmail.com
                  </a>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '1.1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', borderRadius: '14px' }}>
                <div style={{ background: 'rgba(59, 130, 246, 0.15)', color: 'var(--primary-blue)', padding: '0.6rem', borderRadius: '10px' }}>
                  <Phone size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Phone / WhatsApp</div>
                  <a href="tel:+916372611375" style={{ color: '#fff', fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem' }}>
                    +91 6372611375
                  </a>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '1.1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', borderRadius: '14px' }}>
                <div style={{ background: 'rgba(139, 92, 246, 0.15)', color: 'var(--accent-purple)', padding: '0.6rem', borderRadius: '10px' }}>
                  <MapPin size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Location</div>
                  <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem' }}>
                    India (Open to Relocation / Remote)
                  </div>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.8rem' }}>
                Follow & Connect:
              </div>
              <div style={{ display: 'flex', gap: '0.8rem' }}>
                {[
                  { icon: <Linkedin size={18} />, href: 'https://www.linkedin.com', name: 'LinkedIn' },
                  { icon: <Github size={18} />, href: 'https://github.com', name: 'GitHub' },
                  { icon: <Facebook size={18} />, href: 'https://www.facebook.com', name: 'Facebook' }
                ].map((s, idx) => (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '0.6rem 1.1rem',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--text-main)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      transition: 'all 0.25s ease'
                    }}
                    onMouseEnter={(ev) => {
                      ev.currentTarget.style.borderColor = 'var(--primary-cyan)';
                      ev.currentTarget.style.color = 'var(--primary-cyan)';
                    }}
                    onMouseLeave={(ev) => {
                      ev.currentTarget.style.borderColor = 'var(--glass-border)';
                      ev.currentTarget.style.color = 'var(--text-main)';
                    }}
                  >
                    {s.icon} {s.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card"
            style={{ padding: '2.2rem', borderRadius: '24px' }}
          >
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem' }}>
              Send Me a Direct Message
            </h3>

            {submitted ? (
              <div
                style={{
                  background: 'rgba(39, 201, 63, 0.12)',
                  border: '1px solid rgba(39, 201, 63, 0.4)',
                  borderRadius: '16px',
                  padding: '2rem',
                  textAlign: 'center',
                  color: '#4ade80'
                }}
              >
                <CheckCircle2 size={48} style={{ margin: '0 auto 1rem auto' }} />
                <h4 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff', marginBottom: '0.4rem' }}>
                  Message Sent Successfully!
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Thank you for reaching out, Rabindra will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Smith"
                    value={formData.name}
                    onChange={(ev) => setFormData({ ...formData, name: ev.target.value })}
                    style={{
                      width: '100%',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: '10px',
                      padding: '0.85rem 1rem',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'border-color 0.25s ease'
                    }}
                    onFocus={(ev) => (ev.target.style.borderColor = 'var(--primary-cyan)')}
                    onBlur={(ev) => (ev.target.style.borderColor = 'var(--glass-border)')}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. alex@example.com"
                    value={formData.email}
                    onChange={(ev) => setFormData({ ...formData, email: ev.target.value })}
                    style={{
                      width: '100%',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: '10px',
                      padding: '0.85rem 1rem',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'border-color 0.25s ease'
                    }}
                    onFocus={(ev) => (ev.target.style.borderColor = 'var(--primary-cyan)')}
                    onBlur={(ev) => (ev.target.style.borderColor = 'var(--glass-border)')}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                    Subject (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Java Developer Inquiry"
                    value={formData.subject}
                    onChange={(ev) => setFormData({ ...formData, subject: ev.target.value })}
                    style={{
                      width: '100%',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: '10px',
                      padding: '0.85rem 1rem',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'border-color 0.25s ease'
                    }}
                    onFocus={(ev) => (ev.target.style.borderColor = 'var(--primary-cyan)')}
                    onBlur={(ev) => (ev.target.style.borderColor = 'var(--glass-border)')}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your message details here..."
                    value={formData.message}
                    onChange={(ev) => setFormData({ ...formData, message: ev.target.value })}
                    style={{
                      width: '100%',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: '10px',
                      padding: '0.85rem 1rem',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none',
                      resize: 'none',
                      transition: 'border-color 0.25s ease'
                    }}
                    onFocus={(ev) => (ev.target.style.borderColor = 'var(--primary-cyan)')}
                    onBlur={(ev) => (ev.target.style.borderColor = 'var(--glass-border)')}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
                  <Send size={18} /> Send Message Now
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          #contact .container > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
