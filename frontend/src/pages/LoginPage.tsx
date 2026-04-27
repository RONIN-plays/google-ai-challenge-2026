import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, Mail, ChevronRight, AlertTriangle, Fingerprint } from 'lucide-react';
import { motion } from 'framer-motion';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('admin');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      
      // Save role for frontend routing guards
      localStorage.setItem('user_role', role);
      navigate(role === 'admin' ? '/admin' : '/');
      
    } catch (err: any) {
      console.error("Firebase auth error:", err);
      // Clean up Firebase error messages for display
      let errorMessage = 'AUTHORIZATION_FAILURE: INVALID_CREDENTIALS';
      if (err.code === 'auth/email-already-in-use') errorMessage = 'REGISTRATION_FAILURE: EMAIL_IN_USE';
      if (err.code === 'auth/weak-password') errorMessage = 'SECURITY_ALERT: WEAK_PASSWORD (MIN 6 CHARS)';
      if (err.code === 'auth/invalid-email') errorMessage = 'FORMAT_ERROR: INVALID_EMAIL';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', paddingTop: '5rem',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg-color)', position: 'relative', overflow: 'hidden',
    }}>
      {/* Background glow orbs */}
      <div style={{
        position: 'absolute', top: '20%', left: '30%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '20%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ width: '100%', maxWidth: '420px', padding: '0 1rem', zIndex: 10 }}
      >
        <div style={{
          background: 'rgba(15, 15, 35, 0.7)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(168, 85, 247, 0.15)',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 0 60px rgba(168, 85, 247, 0.08), 0 20px 60px rgba(0, 0, 0, 0.5)',
        }}>
          {/* Header */}
          <div style={{
            padding: '2rem', textAlign: 'center',
            borderBottom: '1px solid rgba(168, 85, 247, 0.1)',
            background: 'linear-gradient(180deg, rgba(168, 85, 247, 0.06) 0%, transparent 100%)',
          }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: 64, height: 64, borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.3), rgba(168, 85, 247, 0.1))',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              boxShadow: '0 0 30px rgba(168, 85, 247, 0.2)',
              marginBottom: '1rem',
            }}>
              <Shield size={32} color="#C084FC" />
            </div>
            <h1 style={{
              fontFamily: "'Outfit', sans-serif", fontSize: '1.5rem', fontWeight: 900,
              textTransform: 'uppercase', letterSpacing: '-0.03em', color: '#fff',
            }}>
              SECURE <span className="gradient-text">{isRegister ? 'REGISTRATION' : 'AUTHORIZATION'}</span>
            </h1>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem',
              color: 'var(--text-dim)', letterSpacing: '0.2em', textTransform: 'uppercase',
              marginTop: '0.5rem', fontWeight: 700,
            }}>
              // AEGISNET TACTICAL INTERFACE //
            </p>
          </div>

          <div style={{ padding: '2rem' }}>
            {/* Role Selector */}
            <div style={{
              display: 'flex', gap: '0.25rem', marginBottom: '2rem',
              background: 'rgba(5, 5, 16, 0.6)', padding: '0.25rem', borderRadius: '10px',
              border: '1px solid rgba(168, 85, 247, 0.1)',
            }}>
              {['admin', 'org'].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  style={{
                    flex: 1, padding: '0.75rem', borderRadius: '8px',
                    fontWeight: 800, textTransform: 'uppercase', fontSize: '0.65rem',
                    letterSpacing: '0.05em', cursor: 'pointer',
                    border: 'none',
                    background: role === r ? 'linear-gradient(135deg, var(--neon-violet), var(--neon-purple))' : 'transparent',
                    color: role === r ? '#fff' : 'var(--text-dim)',
                    boxShadow: role === r ? '0 0 15px rgba(168, 85, 247, 0.3)' : 'none',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {r === 'admin' ? 'SYSTEM_ADMIN' : 'ORGANIZATION'}
                </button>
              ))}
            </div>

            <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{
                  display: 'block', fontWeight: 800, textTransform: 'uppercase',
                  fontSize: '0.6rem', letterSpacing: '0.15em', color: 'var(--text-dim)',
                  marginBottom: '0.5rem',
                }}>CREDENTIAL_EMAIL</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} color="#3d3d5c" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="neon-input"
                    style={{ paddingLeft: '2.75rem', fontSize: '0.8rem' }}
                    placeholder="ENTER_ID..."
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{
                  display: 'block', fontWeight: 800, textTransform: 'uppercase',
                  fontSize: '0.6rem', letterSpacing: '0.15em', color: 'var(--text-dim)',
                  marginBottom: '0.5rem',
                }}>SECURITY_TOKEN</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} color="#3d3d5c" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="neon-input"
                    style={{ paddingLeft: '2.75rem', fontSize: '0.8rem' }}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {error && (
                <div style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  borderRadius: '10px', padding: '0.75rem',
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  color: '#f87171',
                }}>
                  <AlertTriangle size={16} />
                  <span style={{ fontWeight: 800, fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="neon-btn btn-primary"
                style={{
                  width: '100%', padding: '1rem', fontSize: '0.85rem',
                  borderRadius: '12px', marginTop: '0.5rem',
                  opacity: isLoading ? 0.7 : 1,
                  cursor: isLoading ? 'not-allowed' : 'pointer'
                }}
              >
                {isLoading ? 'PROCESSING...' : (isRegister ? 'CREATE_ACCOUNT' : 'INITIATE_SESSION')}
                {!isLoading && <ChevronRight size={18} />}
              </button>
            </form>

            <div style={{
              marginTop: '2rem', paddingTop: '1.25rem',
              borderTop: '1px solid rgba(168, 85, 247, 0.1)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              color: 'var(--text-dim)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Fingerprint size={14} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', fontWeight: 700 }}>BIOMETRIC_READY</span>
              </div>
              <span 
                onClick={() => setIsRegister(!isRegister)}
                style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', fontWeight: 700,
                cursor: 'pointer', textDecoration: 'underline', color: '#C084FC',
              }}>
                {isRegister ? 'HAVE_KEY? LOGIN' : 'NO_KEY? REGISTER'}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '0.75rem', color: 'var(--text-dim)',
        }}>
          <div style={{ height: 1, width: 32, background: 'rgba(168, 85, 247, 0.15)' }} />
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>
            DECRYPTING_PACKETS... RSA_2048_ENABLED
          </p>
          <div style={{ height: 1, width: 32, background: 'rgba(168, 85, 247, 0.15)' }} />
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
