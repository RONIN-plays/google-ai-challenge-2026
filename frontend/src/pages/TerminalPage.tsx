import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  ShieldAlert,
  ShieldCheck,
  Database,
  Scan,
  Cpu,
  Search,
  Fingerprint,
  ExternalLink,
  Activity,
  Lock,
  Hexagon,
  Radio,
  FileCheck,
  AlertTriangle,
} from 'lucide-react';

import { useLute } from '../hooks/useLute';

const TerminalPage = () => {
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [walletStatus, setWalletStatus] = useState<any>(null);
  const [leagueId, setLeagueId] = useState('AEGIS-PREMIER');
  const [source, setSource] = useState('Official');
  const [fileName, setFileName] = useState('');
  const { address: userAddress, isConnected } = useLute();

  React.useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await axios.get('http://localhost:8000/blockchain/status');
        setWalletStatus(res.data);
      } catch (e) {
        console.error("Status fetch failed", e);
      }
    };
    fetchStatus();
    const interval = setInterval(fetchStatus, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (!uploadedFile) return;
    setLoading(true);
    setAnalysis(null);
    setProgress(0);
    setFileName(uploadedFile.name);

    const interval = setInterval(() => {
      setProgress((prev) => (prev < 90 ? prev + 15 : prev));
    }, 400);

    const formData = new FormData();
    formData.append('file', uploadedFile);
    formData.append('content', uploadedFile.name);
    formData.append('league_id', leagueId);
    formData.append('original_source', source);

    try {
      const response = await axios.post('http://localhost:8000/analyze', formData);
      clearInterval(interval);
      setProgress(100);
      setTimeout(() => {
        setAnalysis(response.data);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Analysis failed', error);
      clearInterval(interval);
      setLoading(false);
    }
  };

  const isApproved = analysis?.status !== 'REJECTED';

  return (
    <div className="page-wrapper" style={{ maxWidth: '1100px' }}>
      {/* ===== HEADER ROW ===== */}
      <div style={{
        display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: '2rem', gap: '1rem',
      }}>
        <div>
          <h1 style={{
            fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            fontWeight: 900, textTransform: 'uppercase', lineHeight: 1, letterSpacing: '-0.04em',
          }}>
            FORENSIC <span className="gradient-text">TERMINAL</span>
          </h1>
          <p style={{
            marginTop: '0.375rem', color: 'var(--text-muted)', fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: '0.7rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <Fingerprint size={13} />
            SECURE UPLOAD & ANALYSIS GATEWAY
          </p>
        </div>

        {/* Live status chip */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.75rem',
          background: 'rgba(10, 10, 30, 0.7)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(168, 85, 247, 0.12)', borderRadius: '12px',
          padding: '0.625rem 1rem', fontSize: '0.6rem',
          fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}>
          <div style={{
            width: 7, height: 7, borderRadius: '50%',
            background: walletStatus?.node_status === 'connected' ? '#22C55E' : '#EF4444',
            boxShadow: `0 0 8px ${walletStatus?.node_status === 'connected' ? 'rgba(34,197,94,0.5)' : 'rgba(239,68,68,0.5)'}`,
          }} />
          <span>ALG_NODE: {walletStatus?.node_status === 'connected' ? 'LIVE' : 'OFF'}</span>
          {walletStatus && (
            <>
              <div style={{ width: 1, height: 12, background: 'rgba(168,85,247,0.15)' }} />
              <span style={{ color: '#C084FC' }}>{walletStatus.balance_algo?.toFixed(2)} ALGO</span>
            </>
          )}
        </div>
      </div>

      {/* ===== MAIN CONTENT: SINGLE COLUMN FLOW ===== */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        {/* STEP 1: CONFIG + UPLOAD — side by side */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Config panel */}
          <div className="glass-card-static" style={{ padding: '1.5rem' }}>
            <p style={{
              fontWeight: 800, fontSize: '0.6rem', textTransform: 'uppercase',
              color: '#C084FC', letterSpacing: '0.1em', marginBottom: '1rem',
              display: 'flex', alignItems: 'center', gap: '0.375rem',
            }}>
              <Radio size={11} /> SCAN PARAMETERS
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{
                  fontSize: '0.55rem', fontWeight: 800, textTransform: 'uppercase',
                  color: 'var(--text-dim)', letterSpacing: '0.1em', display: 'block', marginBottom: '0.375rem',
                }}>League / Event ID</label>
                <input
                  type="text" value={leagueId}
                  onChange={(e) => setLeagueId(e.target.value)}
                  className="neon-input"
                  style={{ fontSize: '0.75rem', fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', padding: '0.625rem' }}
                  placeholder="E.G. NBA-WEST"
                />
              </div>
              <div>
                <label style={{
                  fontSize: '0.55rem', fontWeight: 800, textTransform: 'uppercase',
                  color: 'var(--text-dim)', letterSpacing: '0.1em', display: 'block', marginBottom: '0.375rem',
                }}>Media Source</label>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="neon-input"
                  style={{ fontSize: '0.75rem', fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', padding: '0.625rem' }}
                >
                  <option value="Official">Official</option>
                  <option value="Partner">Partner</option>
                  <option value="Verified">Verified</option>
                  <option value="Unknown">Unknown</option>
                </select>
              </div>

              {/* Mini info */}
              <div style={{
                marginTop: '0.5rem', padding: '0.75rem', borderRadius: '10px',
                background: 'rgba(168, 85, 247, 0.05)',
                border: '1px solid rgba(168, 85, 247, 0.08)',
                fontSize: '0.6rem', color: 'var(--text-dim)', lineHeight: 1.6,
              }}>
                <Lock size={10} style={{ display: 'inline', marginRight: 4 }} />
                SHA-256 encryption · Real-time Algorand minting
              </div>
            </div>
          </div>

          {/* Upload zone — spans 2 cols */}
          <div className="md:col-span-2 glass-card-static" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <label style={{ flex: 1, display: 'flex', cursor: 'pointer', padding: '2rem' }}>
              <input type="file" style={{ display: 'none' }} onChange={handleUpload} />
              <div style={{
                flex: 1, border: '2px dashed rgba(168, 85, 247, 0.2)',
                borderRadius: '14px', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: '1rem',
                transition: 'all 0.3s ease', padding: '2rem 1rem',
              }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.45)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 40px rgba(168, 85, 247, 0.08)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.2)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                <div style={{
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(168,85,247,0.08))',
                  border: '1px solid rgba(168,85,247,0.3)',
                  borderRadius: '16px', padding: '1.25rem',
                  boxShadow: '0 0 25px rgba(168,85,247,0.15)',
                }}>
                  <Upload size={32} color="#C084FC" />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{
                    fontWeight: 900, fontSize: '1.1rem', textTransform: 'uppercase',
                    fontFamily: "'Outfit', sans-serif", color: '#e2e2f0',
                  }}>
                    Drop media to analyze
                  </p>
                  <p style={{
                    fontSize: '0.65rem', fontWeight: 600, color: 'var(--text-dim)',
                    marginTop: '0.375rem', textTransform: 'uppercase',
                  }}>
                    JPG · PNG · MP4 · Up to 50MB
                  </p>
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* ===== LOADING PHASE ===== */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="glass-card-static"
              style={{ padding: '1.5rem', overflow: 'hidden' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Scan className="animate-spin" size={16} color="#C084FC" />
                  <span style={{ fontWeight: 900, fontSize: '0.8rem', color: '#C084FC', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    ANALYZING: {fileName}
                  </span>
                </div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.25rem', color: '#C084FC', fontWeight: 700 }}>
                  {progress}%
                </span>
              </div>

              {/* Progress bar */}
              <div style={{
                width: '100%', height: '4px', borderRadius: '2px',
                background: 'rgba(168, 85, 247, 0.1)', overflow: 'hidden',
              }}>
                <motion.div
                  style={{
                    height: '100%', borderRadius: '2px',
                    background: 'linear-gradient(90deg, var(--neon-violet), var(--neon-purple), var(--neon-cyan))',
                    boxShadow: '0 0 12px rgba(168, 85, 247, 0.5)',
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>

              {/* Pipeline stages */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3" style={{ marginTop: '1.25rem' }}>
                {[
                  { label: 'HASHING', icon: Hexagon, done: progress > 20 },
                  { label: 'WATCHTOWER', icon: Search, done: progress > 45 },
                  { label: 'AUDITOR', icon: ShieldCheck, done: progress > 70 },
                  { label: 'MINTING', icon: Database, done: progress > 90 },
                ].map((stage, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.625rem 0.75rem', borderRadius: '10px',
                    background: stage.done ? 'rgba(34, 197, 94, 0.08)' : 'rgba(168, 85, 247, 0.04)',
                    border: `1px solid ${stage.done ? 'rgba(34,197,94,0.2)' : 'rgba(168,85,247,0.08)'}`,
                    transition: 'all 0.3s ease',
                  }}>
                    <stage.icon size={13} color={stage.done ? '#4ade80' : '#3d3d5c'} />
                    <span style={{
                      fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: stage.done ? '#4ade80' : 'var(--text-dim)',
                    }}>
                      {stage.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===== RESULTS ===== */}
        <AnimatePresence>
          {analysis && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              {/* Verdict Banner */}
              <div style={{
                borderRadius: '16px', padding: '1.75rem',
                background: isApproved
                  ? 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(6,182,212,0.04))'
                  : 'linear-gradient(135deg, rgba(239,68,68,0.08), rgba(168,85,247,0.04))',
                border: `1px solid ${isApproved ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
                display: 'flex', alignItems: 'center', gap: '1.5rem',
                flexWrap: 'wrap',
              }}>
                <div style={{
                  padding: '1rem', borderRadius: '14px',
                  background: isApproved ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                  border: `1px solid ${isApproved ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)'}`,
                  boxShadow: isApproved ? '0 0 20px rgba(34,197,94,0.15)' : '0 0 20px rgba(239,68,68,0.15)',
                }}>
                  {isApproved
                    ? <ShieldCheck size={36} color="#4ade80" />
                    : <ShieldAlert size={36} color="#f87171" />
                  }
                </div>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <h2 style={{
                    fontFamily: "'Outfit', sans-serif", fontSize: '1.5rem', fontWeight: 900,
                    textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 1.1,
                    color: isApproved ? '#4ade80' : '#f87171',
                  }}>
                    {isApproved ? 'ASSET AUTHENTICATED' : 'IP VIOLATION DETECTED'}
                  </h2>
                  <p style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.25rem' }}>
                    Trust Score: {(analysis.trust_score * 100).toFixed(1)}% · Status ID: {analysis.blockchain?.asset_id ?? 'N/A'}
                  </p>
                </div>
                <span className={isApproved ? 'badge-verified' : 'badge-flagged'}>
                  {isApproved ? <FileCheck size={10} /> : <AlertTriangle size={10} />}
                  {isApproved ? 'VERIFIED' : 'FLAGGED'}
                </span>
              </div>

              {/* Detail cards row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Evidence */}
                <div className="glass-card-static" style={{ padding: '1.25rem' }}>
                  <p style={{ fontSize: '0.6rem', fontWeight: 800, color: '#C084FC', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.625rem' }}>
                    🔍 WATCHTOWER ANALYSIS
                  </p>
                  <p style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem',
                    color: 'var(--text-muted)', lineHeight: 1.7, fontStyle: 'italic',
                  }}>
                    "{analysis.watchtower?.reasoning || 'No reasoning provided'}"
                  </p>
                  <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                    <span style={{
                      fontSize: '0.55rem', fontWeight: 800, textTransform: 'uppercase',
                      padding: '0.2rem 0.5rem', borderRadius: '6px',
                      background: analysis.watchtower?.tamper_flag ? 'rgba(239,68,68,0.12)' : 'rgba(34,197,94,0.12)',
                      color: analysis.watchtower?.tamper_flag ? '#f87171' : '#4ade80',
                      border: `1px solid ${analysis.watchtower?.tamper_flag ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.2)'}`,
                    }}>
                      TAMPER: {analysis.watchtower?.tamper_flag ? 'YES' : 'NO'}
                    </span>
                    <span style={{
                      fontSize: '0.55rem', fontWeight: 800, textTransform: 'uppercase',
                      padding: '0.2rem 0.5rem', borderRadius: '6px',
                      background: 'rgba(168,85,247,0.1)',
                      color: '#C084FC',
                      border: '1px solid rgba(168,85,247,0.2)',
                    }}>
                      AUTH: {((analysis.watchtower?.authenticity_score || 0) * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>

                {/* Auditor */}
                <div className="glass-card-static" style={{ padding: '1.25rem' }}>
                  <p style={{ fontSize: '0.6rem', fontWeight: 800, color: '#06B6D4', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.625rem' }}>
                    ⚖️ AUDITOR VERDICT
                  </p>
                  <p style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem',
                    color: 'var(--text-muted)', lineHeight: 1.7, fontStyle: 'italic',
                  }}>
                    "{analysis.auditor?.reasoning || 'Consensus validated.'}"
                  </p>
                  <div style={{ marginTop: '0.75rem' }}>
                    <span style={{
                      fontSize: '0.55rem', fontWeight: 800, textTransform: 'uppercase',
                      padding: '0.2rem 0.5rem', borderRadius: '6px',
                      background: analysis.auditor?.status === 'verified' ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                      color: analysis.auditor?.status === 'verified' ? '#4ade80' : '#f87171',
                      border: `1px solid ${analysis.auditor?.status === 'verified' ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
                    }}>
                      VOTE: {analysis.auditor?.status === 'verified' ? 'APPROVE' : 'FLAG'}
                    </span>
                  </div>
                </div>

                {/* Blockchain */}
                <div className="glass-card-static" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '0.6rem', fontWeight: 800, color: '#4ade80', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.625rem' }}>
                      ⛓️ BLOCKCHAIN RECEIPT
                    </p>
                    <p style={{
                      fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem',
                      color: 'var(--text-dim)', wordBreak: 'break-all', lineHeight: 1.5,
                    }}>
                      {analysis.blockchain?.tx_hash ?? 'N/A'}
                    </p>
                  </div>
                  <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                      <Database size={11} color="#C084FC" />
                      <span style={{ fontSize: '0.55rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)' }}>
                        {analysis.blockchain?.method === 'signed_hash' ? 'MongoDB' : 'Algorand'}
                      </span>
                    </div>
                    {analysis.blockchain?.explorer_url && (
                      <a
                        href={analysis.blockchain.explorer_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neon-btn btn-primary"
                        style={{ fontSize: '0.5rem', padding: '0.25rem 0.5rem', borderRadius: '6px', textDecoration: 'none' }}
                      >
                        EXPLORER <ExternalLink size={9} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Console log */}
              <div className="glass-card-static" style={{ overflow: 'hidden' }}>
                <div style={{
                  padding: '0.75rem 1.25rem',
                  borderBottom: '1px solid rgba(168,85,247,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <Activity size={12} /> EXECUTION LOG
                  </span>
                  <span style={{ fontSize: '0.55rem', fontFamily: "'JetBrains Mono', monospace", color: 'var(--text-dim)' }}>
                    {new Date().toLocaleTimeString()}
                  </span>
                </div>
                <div style={{
                  padding: '1rem 1.25rem',
                  fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem',
                  maxHeight: '7rem', overflowY: 'auto',
                  background: 'rgba(5, 5, 16, 0.5)',
                }}>
                  <p style={{ opacity: 0.35, marginBottom: '0.25rem' }}>[{new Date().toISOString()}] INIT_SCAN...</p>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                    {'>'} WATCHTOWER: {analysis.watchtower?.violation_type || 'None'} — score {analysis.watchtower?.authenticity_score?.toFixed(2)}
                  </p>
                  <p style={{ color: '#C084FC', marginBottom: '0.25rem', fontWeight: 700 }}>
                    {'>'} AUDITOR: {analysis.auditor?.status?.toUpperCase()} — confidence {analysis.auditor?.verified_score?.toFixed(2)}
                  </p>
                  <p style={{ color: '#06B6D4', fontWeight: 700 }}>
                    {'>'} TREASURER: {analysis.blockchain?.method === 'on_chain' ? 'ASA MINTED' : 'HASH SIGNED'} ✓
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!analysis && !loading && (
          <div className="glass-card-static" style={{
            padding: '4rem 2rem',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', textAlign: 'center',
          }}>
            <div style={{
              width: 100, height: 100, borderRadius: '50%',
              border: '2px solid rgba(168, 85, 247, 0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '1.5rem',
              boxShadow: '0 0 40px rgba(168, 85, 247, 0.05)',
            }}>
              <Cpu size={40} color="#3d3d5c" />
            </div>
            <p style={{
              fontWeight: 900, fontSize: '1rem', textTransform: 'uppercase',
              letterSpacing: '-0.01em', color: 'var(--text-dim)',
              fontFamily: "'Outfit', sans-serif",
            }}>
              Awaiting forensic data
            </p>
            <p style={{
              fontSize: '0.7rem', fontWeight: 500, color: 'var(--text-dim)',
              marginTop: '0.375rem', maxWidth: '320px', lineHeight: 1.6,
            }}>
              Upload a media file above to begin the AI verification and blockchain minting pipeline.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TerminalPage;
