import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, LinkedinIcon, GithubIcon, FacebookIcon, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzSZa26WXzM1DEV2CXJmnlQMtTJ4Sk6FXmDNi0dTH5-Q8hh8aTozACs9bVimQ33qx6MbA/exec';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const submitWithHiddenForm = (requestId) =>
    new Promise((resolve) => {
      const iframe = document.createElement('iframe');
      iframe.name = `portfolio-form-${requestId}`;
      iframe.style.display = 'none';
      document.body.appendChild(iframe);

      const form = document.createElement('form');
      form.method = 'POST';
      form.action = APPS_SCRIPT_URL;
      form.target = iframe.name;
      form.enctype = 'application/x-www-form-urlencoded';

      const fields = { ...formData, requestId };
      Object.entries(fields).forEach(([name, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();

      setTimeout(() => {
        form.remove();
        iframe.remove();
        resolve();
      }, 1200);
    });

  const verifySubmission = (requestId) =>
    new Promise((resolve, reject) => {
      const callbackName = `portfolioVerify_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const script = document.createElement('script');
      const timeout = setTimeout(() => {
        delete window[callbackName];
        script.remove();
        reject(new Error('Submission verification timed out. Please check the Sheet and try again.'));
      }, 8000);

      window[callbackName] = (data) => {
        clearTimeout(timeout);
        delete window[callbackName];
        script.remove();
        if (data && data.found) resolve();
        else reject(new Error('Submission was not found in the Sheet. Please try again.'));
      };

      script.onerror = () => {
        clearTimeout(timeout);
        delete window[callbackName];
        script.remove();
        reject(new Error('Could not verify the submission. Please try again.'));
      };

      script.src = `${APPS_SCRIPT_URL}?requestId=${encodeURIComponent(requestId)}&callback=${callbackName}`;
      document.body.appendChild(script);
    });

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const requestId = `portfolio-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      await submitWithHiddenForm(requestId);
      await verifySubmission(requestId);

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
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to send the message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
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
                  { icon: <LinkedinIcon size={18} />, href: 'https://www.linkedin.com', name: 'LinkedIn' },
                  { icon: <GithubIcon size={18} />, href: 'https://github.com/098Rabindra/Portfolio_1', name: 'GitHub' },
                  { icon: <FacebookIcon size={18} />, href: 'https://www.facebook.com', name: 'Facebook' }
                ].map((s, idx) => (
                  <motion.a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-button"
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
                      position: 'relative',
                      overflow: 'hidden',
                      boxShadow: '0 0 10px rgba(0, 242, 254, 0.08)'
                    }}
                    animate={{
                      y: [0, -3, 0],
                      boxShadow: [
                        '0 0 10px rgba(0, 242, 254, 0.08)',
                        '0 0 18px rgba(0, 242, 254, 0.24)',
                        '0 0 10px rgba(0, 242, 254, 0.08)'
                      ]
                    }}
                    transition={{
                      y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.16 },
                      boxShadow: { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.14 }
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span aria-hidden="true" className="contact-social-shimmer" />
                    {s.icon} <span>{s.name}</span>
                  </motion.a>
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
                {submitError && (
                  <div role="alert" style={{ padding: '0.85rem 1rem', borderRadius: '10px', background: 'rgba(248, 113, 113, 0.12)', border: '1px solid rgba(248, 113, 113, 0.45)', color: '#fca5a5', fontSize: '0.9rem' }}>
                    {submitError}
                  </div>
                )}
                <div>
                  <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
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
                  <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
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
                  <label htmlFor="contact-subject" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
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
                  <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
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

                <button type="submit" disabled={isSubmitting} className="btn-primary send-message-button" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem', position: 'relative', overflow: 'hidden', opacity: isSubmitting ? 0.72 : 1, cursor: isSubmitting ? 'wait' : 'pointer' }}>
                  <span aria-hidden="true" className="send-message-orbit" />
                  <span aria-hidden="true" className="send-message-wave" />
                  <span className="send-message-icon"><Send size={18} /></span>
                  <span>{isSubmitting ? 'Sending...' : 'Send Message Now'}</span>
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
      <style>{`
        @keyframes send-message-orbit {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes send-message-wave {
          0% { transform: translateX(-130%) skewX(-18deg); }
          55%, 100% { transform: translateX(130%) skewX(-18deg); }
        }
        @keyframes send-message-breathe {
          0%, 100% { box-shadow: 0 0 14px rgba(0, 242, 254, 0.18), 0 0 0 0 rgba(0, 242, 254, 0.18); }
          50% { box-shadow: 0 0 28px rgba(0, 242, 254, 0.42), 0 0 0 8px rgba(0, 242, 254, 0.06); }
        }
        @keyframes send-message-bounce {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          35% { transform: translate(4px, -4px) rotate(-7deg); }
          65% { transform: translate(-2px, 2px) rotate(3deg); }
        }
        #contact .send-message-button {
          animation: send-message-breathe 2.4s ease-in-out infinite;
          isolation: isolate;
        }
        #contact .send-message-button:hover {
          animation: send-message-breathe 1.3s ease-in-out infinite;
        }
        #contact .send-message-orbit {
          position: absolute;
          width: 180%;
          height: 380%;
          left: -40%;
          top: -140%;
          background: conic-gradient(from 0deg, transparent 0 28%, rgba(0, 242, 254, 0.9) 35%, transparent 43% 72%, rgba(0, 168, 255, 0.72) 82%, transparent 92%);
          opacity: 0.42;
          animation: send-message-orbit 4.2s linear infinite;
          z-index: -1;
        }
        #contact .send-message-wave {
          position: absolute;
          inset: 0;
          background: linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.52) 50%, transparent 75%);
          transform: translateX(-130%) skewX(-18deg);
          animation: send-message-wave 3.2s ease-in-out infinite;
          z-index: 1;
          pointer-events: none;
        }
        #contact .send-message-icon {
          display: inline-flex;
          position: relative;
          z-index: 2;
          animation: send-message-bounce 1.8s ease-in-out infinite;
        }
        #contact .send-message-button > span:last-child {
          position: relative;
          z-index: 2;
        }
        @keyframes contact-social-shimmer {
          0% { transform: translateX(-140%); }
          55%, 100% { transform: translateX(140%); }
        }
        .contact-social-button::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #00f2fe, #00a8ff);
          transform: scale(0);
          transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 0;
        }
        .contact-social-button:hover::before,
        .contact-social-button:focus-visible::before {
          transform: scale(1);
        }
        .contact-social-button:hover,
        .contact-social-button:focus-visible {
          color: #061319 !important;
          border-color: transparent !important;
        }
        .contact-social-button > svg,
        .contact-social-button > span:not(.contact-social-shimmer) {
          position: relative;
          z-index: 1;
        }
        .contact-social-button .contact-social-shimmer {
          position: absolute;
          inset: 0;
          background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.55) 50%, transparent 65%);
          transform: translateX(-140%);
          z-index: 2;
          pointer-events: none;
          animation: contact-social-shimmer 2.8s ease-in-out infinite;
        }
        @media (max-width: 900px) {
          #contact .container > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
