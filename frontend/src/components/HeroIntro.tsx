import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap } from 'lucide-react';

const NUM_PARTICLES = 40;

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

const HeroIntro = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState<'loading' | 'reveal' | 'exit'>('loading');
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    // Generate particles once
    particlesRef.current = Array.from({ length: NUM_PARTICLES }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2,
    }));

    const t1 = setTimeout(() => setPhase('reveal'), 1500);
    const t2 = setTimeout(() => setPhase('exit'), 4500);
    const t3 = setTimeout(onComplete, 5200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'exit' && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#050510',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            cursor: 'pointer',
          }}
          onClick={() => {
            setPhase('exit');
            setTimeout(onComplete, 700);
          }}
        >
          {/* Perspective Grid Floor */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: '-50%',
              width: '200%',
              height: '60%',
              background: `
                linear-gradient(transparent 0%, rgba(168, 85, 247, 0.03) 100%),
                repeating-linear-gradient(90deg, rgba(168, 85, 247, 0.08) 0px, transparent 1px, transparent 80px),
                repeating-linear-gradient(0deg, rgba(168, 85, 247, 0.08) 0px, transparent 1px, transparent 80px)
              `,
              transform: 'perspective(500px) rotateX(60deg)',
              transformOrigin: 'center top',
              animation: 'gridScroll 3s linear infinite',
            }}
          />

          {/* Radial glow */}
          <div
            style={{
              position: 'absolute',
              top: '40%',
              left: '50%',
              width: '800px',
              height: '800px',
              transform: 'translate(-50%, -50%)',
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, rgba(124, 58, 237, 0.05) 40%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          {/* Floating particles */}
          {particlesRef.current.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.6, 0.3, 0.7, 0] }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
              }}
              style={{
                position: 'absolute',
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                background: p.id % 3 === 0 ? '#06B6D4' : '#A855F7',
                boxShadow: `0 0 ${p.size * 3}px ${p.id % 3 === 0 ? 'rgba(6,182,212,0.5)' : 'rgba(168,85,247,0.5)'}`,
                pointerEvents: 'none',
              }}
            />
          ))}

          {/* Central content */}
          <div style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
            {/* 3D Rotating Shield */}
            <motion.div
              initial={{ scale: 0, rotateY: -180 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 120,
                height: 120,
                borderRadius: '24px',
                border: '2px solid rgba(168, 85, 247, 0.4)',
                background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.3), rgba(168, 85, 247, 0.1))',
                boxShadow: '0 0 40px rgba(168, 85, 247, 0.3), 0 0 80px rgba(168, 85, 247, 0.1), inset 0 0 30px rgba(168, 85, 247, 0.1)',
                transformStyle: 'preserve-3d',
                perspective: '800px',
                marginBottom: '2rem',
              }}
            >
              <motion.div
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Shield size={56} color="#C084FC" strokeWidth={1.5} />
              </motion.div>
            </motion.div>

            {/* Title with glitch reveal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={phase === 'reveal' || phase === 'loading' ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  margin: 0,
                  textTransform: 'uppercase',
                }}
              >
                <span style={{ color: '#fff' }}>AEGIS</span>
                <span
                  style={{
                    background: 'linear-gradient(135deg, #C084FC, #06B6D4)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  NET-X
                </span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={phase === 'reveal' ? { opacity: 1, y: 0 } : { opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.7rem',
                fontWeight: 700,
                color: '#6b6b8d',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                marginTop: '1rem',
              }}
            >
              DIGITAL ASSET PROTECTION // FORENSIC DEFENSE SYSTEM
            </motion.p>

            {/* Animated line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 1.5, ease: 'easeInOut' }}
              style={{
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #A855F7, #06B6D4, transparent)',
                marginTop: '1.5rem',
                transformOrigin: 'center',
              }}
            />

            {/* Enter button */}
            <AnimatePresence>
              {phase === 'reveal' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  style={{ marginTop: '2.5rem' }}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPhase('exit');
                      setTimeout(onComplete, 700);
                    }}
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      padding: '1rem 2.5rem',
                      background: 'linear-gradient(135deg, #7C3AED, #A855F7)',
                      color: 'white',
                      border: '1px solid rgba(168, 85, 247, 0.5)',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      boxShadow: '0 0 30px rgba(168, 85, 247, 0.4), 0 4px 20px rgba(0, 0, 0, 0.5)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLButtonElement).style.boxShadow = '0 0 50px rgba(168, 85, 247, 0.6), 0 4px 30px rgba(0, 0, 0, 0.5)';
                      (e.target as HTMLButtonElement).style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(168, 85, 247, 0.4), 0 4px 20px rgba(0, 0, 0, 0.5)';
                      (e.target as HTMLButtonElement).style.transform = 'none';
                    }}
                  >
                    <Zap size={16} />
                    ENTER WARROOM
                  </button>

                  <p
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.6rem',
                      color: '#3d3d5c',
                      marginTop: '1rem',
                      letterSpacing: '0.1em',
                    }}
                  >
                    CLICK ANYWHERE TO SKIP
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HeroIntro;
