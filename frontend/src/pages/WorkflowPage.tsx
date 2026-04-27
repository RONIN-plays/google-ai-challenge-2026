import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Fingerprint,
  BrainCircuit,
  ShieldCheck,
  Link2,
  Terminal,
  Upload,
  Zap,
  ArrowRight,
  Shield,
  Lock,
  Cpu,
  BarChart3,
} from 'lucide-react';

const WorkflowPage = () => {
  const steps = [
    {
      id: 1,
      title: 'UPLOAD & FINGERPRINT',
      icon: Fingerprint,
      description: 'Media is ingested through the secure upload gateway. A unique SHA-256 cryptographic hash is generated instantly as the asset identifier.',
      color: '#C084FC',
      glow: 'rgba(192, 132, 252, 0.3)',
    },
    {
      id: 2,
      title: 'FORENSIC AI ANALYSIS',
      icon: BrainCircuit,
      description: 'The Watchtower AI Agent analyzes content for IP violations, deepfakes, and copyright infringement using deep vision models.',
      color: '#f87171',
      glow: 'rgba(248, 113, 113, 0.3)',
    },
    {
      id: 3,
      title: 'AUDITOR CONSENSUS',
      icon: ShieldCheck,
      description: 'The Auditor Agent reviews confidence scores and performs cross-reference checks against the global registry.',
      color: '#4ade80',
      glow: 'rgba(74, 222, 128, 0.3)',
    },
    {
      id: 4,
      title: 'BLOCKCHAIN MINTING',
      icon: Link2,
      description: 'Upon verification, the Treasurer Agent mints an Algorand Standard Asset (ASA) embedding forensic data immutably on-chain.',
      color: '#06B6D4',
      glow: 'rgba(6, 182, 212, 0.3)',
    },
  ];

  const features = [
    {
      icon: Shield,
      title: 'IP ENFORCEMENT',
      description: 'Real-time detection of unauthorized use across 1,400+ digital platforms.',
      color: '#C084FC',
    },
    {
      icon: Cpu,
      title: 'MULTI-AGENT AI',
      description: 'Orchestrated AI pipeline with Watchtower, Auditor, and Treasurer agents.',
      color: '#06B6D4',
    },
    {
      icon: Lock,
      title: 'IMMUTABLE PROOF',
      description: 'Cryptographic proof of ownership stored permanently on Algorand blockchain.',
      color: '#4ade80',
    },
    {
      icon: BarChart3,
      title: 'WAR ROOM ANALYTICS',
      description: 'Premium dashboard for real-time monitoring of media propagation globally.',
      color: '#F59E0B',
    },
  ];

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* ===== HERO SECTION ===== */}
      <section style={{
        minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '7rem 1rem 4rem', position: 'relative', overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)',
          width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', right: '10%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.05) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '900px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.2)',
              borderRadius: '20px', padding: '0.375rem 1rem', marginBottom: '1.5rem',
            }}>
              <Zap size={12} color="#C084FC" />
              <span style={{
                fontWeight: 800, fontSize: '0.65rem', textTransform: 'uppercase',
                letterSpacing: '0.15em', color: '#C084FC',
              }}>
                SPORTS MEDIA WAR ROOM
              </span>
            </div>

            {/* Main heading */}
            <h1 style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(2.5rem, 7vw, 5rem)',
              fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.04em',
              marginBottom: '1.5rem',
            }}>
              <span style={{ color: '#fff' }}>PROTECT YOUR</span>
              <br />
              <span style={{
                background: 'linear-gradient(135deg, #C084FC, #06B6D4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                DIGITAL ASSETS
              </span>
            </h1>

            <p style={{
              fontSize: '1.1rem', fontWeight: 500, color: 'var(--text-muted)',
              maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.7,
            }}>
              AI-powered forensic analysis and blockchain-verified provenance
              for sports media organizations. Detect tampering, enforce IP rights,
              and mint immutable proof of ownership.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link
                to="/terminal"
                className="neon-btn btn-primary"
                style={{
                  fontSize: '0.85rem', padding: '1rem 2rem',
                  textDecoration: 'none', borderRadius: '14px',
                }}
              >
                <Terminal size={18} />
                OPEN TERMINAL
              </Link>
              <Link
                to="/login"
                className="neon-btn btn-secondary"
                style={{
                  fontSize: '0.85rem', padding: '1rem 2rem',
                  textDecoration: 'none', borderRadius: '14px',
                }}
              >
                <Upload size={18} />
                REGISTER & LOGIN
              </Link>
            </div>
          </motion.div>

          {/* Animated line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1.5, ease: 'easeInOut' }}
            style={{
              height: '1px', marginTop: '4rem',
              background: 'linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.3), rgba(6, 182, 212, 0.3), transparent)',
              transformOrigin: 'center',
            }}
          />
        </div>
      </section>

      {/* ===== FEATURES GRID ===== */}
      <section style={{ padding: '2rem 1rem 5rem', maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontSize: '2rem', fontWeight: 900,
            textTransform: 'uppercase', letterSpacing: '-0.03em',
          }}>
            WHY <span className="gradient-text">AEGISNET-X</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.85rem', fontWeight: 500 }}>
            Built for the modern digital sports ecosystem
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              style={{
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(168, 85, 247, 0.1)',
                borderRadius: '16px',
                padding: '1.75rem',
                transition: 'all 0.3s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${feat.color}40`;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 25px ${feat.color}20`;
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.1)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                (e.currentTarget as HTMLElement).style.transform = 'none';
              }}
            >
              <div style={{
                padding: '0.75rem', borderRadius: '12px', display: 'inline-flex',
                background: `${feat.color}12`, border: `1px solid ${feat.color}25`,
                marginBottom: '1rem',
              }}>
                <feat.icon size={22} color={feat.color} />
              </div>
              <h3 style={{
                fontFamily: "'Outfit', sans-serif", fontWeight: 900,
                fontSize: '0.9rem', textTransform: 'uppercase',
                letterSpacing: '0.02em', marginBottom: '0.5rem',
              }}>
                {feat.title}
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6, fontWeight: 500 }}>
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== WORKFLOW PIPELINE ===== */}
      <section style={{
        padding: '5rem 1rem', maxWidth: '1100px', margin: '0 auto',
        borderTop: '1px solid rgba(168, 85, 247, 0.08)',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontSize: '2rem', fontWeight: 900,
            textTransform: 'uppercase', letterSpacing: '-0.03em',
          }}>
            THE <span className="gradient-text">PIPELINE</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.85rem', fontWeight: 500 }}>
            Understanding the AegisNet-X decentralized workflow
          </p>
        </motion.div>

        <div style={{ position: 'relative' }}>
          {/* Vertical neon line (desktop) */}
          <div
            className="hidden md:block"
            style={{
              position: 'absolute', left: '50%', top: 0, bottom: 0,
              width: '2px', transform: 'translateX(-50%)',
              background: 'linear-gradient(180deg, var(--neon-purple), var(--neon-cyan), var(--neon-purple))',
              opacity: 0.2,
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center gap-6 ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Node */}
                  <div
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2"
                    style={{
                      width: 44, height: 44, borderRadius: '50%',
                      alignItems: 'center', justifyContent: 'center',
                      fontWeight: 900, fontSize: '1rem', zIndex: 10,
                      background: 'var(--bg-card-solid)',
                      border: `2px solid ${step.color}`,
                      color: step.color,
                      boxShadow: `0 0 20px ${step.glow}`,
                    }}
                  >
                    {step.id}
                  </div>

                  {/* Card */}
                  <div className="w-full md:w-1/2">
                    <div
                      className={isEven ? 'md:mr-10' : 'md:ml-10'}
                      style={{
                        background: 'var(--glass-bg)',
                        backdropFilter: 'blur(16px)',
                        border: '1px solid rgba(168, 85, 247, 0.1)',
                        borderRadius: '16px',
                        padding: '1.5rem',
                        transition: 'all 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = `${step.color}40`;
                        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 25px ${step.glow.replace('0.3', '0.12')}`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.1)';
                        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        {/* Mobile step number */}
                        <div
                          className="md:hidden"
                          style={{
                            width: 32, height: 32, borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 900, fontSize: '0.8rem', flexShrink: 0,
                            background: `${step.color}15`, border: `1px solid ${step.color}30`,
                            color: step.color,
                          }}
                        >
                          {step.id}
                        </div>
                        <div style={{
                          padding: '0.5rem', borderRadius: '10px',
                          background: `${step.color}12`, border: `1px solid ${step.color}25`,
                        }}>
                          <step.icon size={20} color={step.color} />
                        </div>
                        <h3 style={{
                          fontSize: '1rem', fontWeight: 900,
                          textTransform: 'uppercase', letterSpacing: '-0.01em',
                          fontFamily: "'Outfit', sans-serif",
                        }}>
                          {step.title}
                        </h3>
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.7, fontWeight: 500 }}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section style={{
        padding: '5rem 1rem', textAlign: 'center',
        borderTop: '1px solid rgba(168, 85, 247, 0.08)',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: '600px', margin: '0 auto' }}
        >
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontSize: '2rem', fontWeight: 900,
            textTransform: 'uppercase', letterSpacing: '-0.03em', marginBottom: '1rem',
          }}>
            READY TO <span className="gradient-text">PROTECT?</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem', lineHeight: 1.7 }}>
            Upload your sports media assets, let our AI agents verify authenticity,
            and mint immutable proof of ownership on the Algorand blockchain.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link
              to="/terminal"
              className="neon-btn btn-primary"
              style={{ fontSize: '0.85rem', padding: '1rem 2rem', textDecoration: 'none', borderRadius: '14px' }}
            >
              <Terminal size={18} />
              LAUNCH TERMINAL
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default WorkflowPage;
