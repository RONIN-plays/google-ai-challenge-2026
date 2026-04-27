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
  ChevronRight,
  ExternalLink,
  Activity,
  Lock,
} from 'lucide-react';

import { useLute } from '../hooks/useLute';

const TerminalPage = () => {
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [walletStatus, setWalletStatus] = useState<any>(null);
  const [leagueId, setLeagueId] = useState('AEGIS-PREMIER');
  const [source, setSource] = useState('Official');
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

  const statusText = analysis?.status === 'REJECTED' ? 'IP VIOLATION DETECTED' : 'ASSET AUTHENTICATED';

  return (
    <div className="page-wrapper" style={{ maxWidth: '1280px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', gap: '1.5rem' }}>
        <div>
          <h1 style={{
            fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
            fontWeight: 900, textTransform: 'uppercase', lineHeight: 1, letterSpacing: '-0.04em',
          }}>
            FORENSIC <br />
            <span className="gradient-text">TERMINAL</span>
          </h1>
          <p style={{
            marginTop: '0.5rem', color: 'var(--text-muted)', fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '0.75rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <Fingerprint size={14} />
            SECURE UPLOAD GATEWAY // ASSET TRACKING ACTIVE
          </p>
        </div>

        {/* Status Panel */}
        <div style={{
          background: 'rgba(10, 10, 30, 0.8)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(168, 85, 247, 0.15)', borderRadius: '12px',
          padding: '1rem 1.25rem', fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.6rem', textTransform: 'uppercase', minWidth: '280px',
          color: 'var(--text-muted)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: walletStatus?.node_status === 'connected' ? '#22C55E' : '#EF4444',
              boxShadow: walletStatus?.node_status === 'connected' ? '0 0 10px rgba(34,197,94,0.5)' : '0 0 10px rgba(239,68,68,0.5)',
            }} />
            <span>SYSTEM: {walletStatus?.node_status === 'connected' ? 'OPTIMAL' : 'ERROR'} | ALG_NODE: {walletStatus?.node_status === 'connected' ? 'CONNECTED' : 'OFFLINE'}</span>
          </div>
          {walletStatus && (
            <div style={{ marginTop: '0.75rem', borderTop: '1px solid rgba(168,85,247,0.12)', paddingTop: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                <span>TREASURER: {walletStatus.wallet_address?.substring(0, 8)}...</span>
                <span style={{ color: '#C084FC' }}>{walletStatus.balance_algo.toFixed(2)} ALGO</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>USER: {userAddress?.substring(0, 8)}...</span>
                <span style={{ color: walletStatus.is_aligned ? '#4ade80' : '#fbbf24' }}>
                  {walletStatus.is_aligned ? 'ALIGNED' : 'MISALIGNED'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ===== TWO-COLUMN LAYOUT ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* ===== LEFT COLUMN: Upload ===== */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card-static" style={{ overflow: 'hidden' }}>
            {/* Terminal bar */}
            <div style={{
              background: 'rgba(10, 10, 25, 0.9)', borderBottom: '1px solid rgba(168,85,247,0.12)',
              borderRadius: '16px 16px 0 0', padding: '0.75rem 1.25rem',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontWeight: 900, fontSize: '0.65rem', letterSpacing: '0.1em', color: '#C084FC', textTransform: 'uppercase' }}>
                DRAG_DROP_MODULE.EXE
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#F59E0B' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E' }} />
              </div>
            </div>

            {/* Config inputs */}
            <div style={{ padding: '1.25rem', borderBottom: '1px solid rgba(168,85,247,0.08)' }}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)', letterSpacing: '0.1em', display: 'block', marginBottom: '0.375rem' }}>
                    League Identifier
                  </label>
                  <input
                    type="text"
                    value={leagueId}
                    onChange={(e) => setLeagueId(e.target.value)}
                    className="neon-input"
                    style={{ fontSize: '0.75rem', fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', padding: '0.625rem 0.875rem' }}
                    placeholder="E.G. NBA-WEST"
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)', letterSpacing: '0.1em', display: 'block', marginBottom: '0.375rem' }}>
                    Media Source
                  </label>
                  <select
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className="neon-input"
                    style={{ fontSize: '0.75rem', fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', padding: '0.625rem 0.875rem' }}
                  >
                    <option value="Official">Official</option>
                    <option value="Partner">Partner</option>
                    <option value="Verified">Verified</option>
                    <option value="Unknown">Unknown</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Upload area */}
            <label style={{ display: 'block', padding: '2rem', cursor: 'pointer' }}>
              <input type="file" style={{ display: 'none' }} onChange={handleUpload} />
              <div style={{
                border: '2px dashed rgba(168, 85, 247, 0.25)',
                borderRadius: '12px',
                padding: '3rem 1.5rem',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
                transition: 'all 0.3s ease',
              }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.5)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px rgba(168, 85, 247, 0.1)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.25)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                <div style={{
                  background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.3), rgba(168, 85, 247, 0.1))',
                  border: '1px solid rgba(168, 85, 247, 0.3)',
                  borderRadius: '14px', padding: '1rem',
                  boxShadow: '0 0 20px rgba(168, 85, 247, 0.2)',
                }}>
                  <Upload size={28} color="#C084FC" />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontWeight: 900, fontSize: '1.1rem', textTransform: 'uppercase', fontStyle: 'italic', color: '#e2e2f0' }}>
                    Initiate Asset Scan
                  </p>
                  <p style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-dim)', marginTop: '0.25rem', textTransform: 'uppercase' }}>
                    Support: JPG, PNG, MP4 (MAX 50MB)
                  </p>
                </div>
              </div>
            </label>

            {/* Footer bar */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(168, 85, 247, 0.1))',
              borderTop: '1px solid rgba(168,85,247,0.15)',
              padding: '0.625rem', textAlign: 'center',
              fontWeight: 800, fontSize: '0.6rem', textTransform: 'uppercase',
              color: '#C084FC', letterSpacing: '0.05em',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              borderRadius: '0 0 16px 16px',
            }}>
              <Lock size={10} />
              SHA-256 ASSET ENCRYPTION ACTIVE // REAL-TIME MINTING READY
            </div>
          </div>

          {/* Loading indicator */}
          <AnimatePresence>
            {loading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="glass-card-static"
                style={{ padding: '1.5rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontWeight: 900, fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: '0.5rem', letterSpacing: '0.1em', fontSize: '0.8rem', color: '#C084FC' }}>
                    <Scan className="animate-spin" size={16} />
                    DECRYPTING_SIGNAL...
                  </span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.25rem', color: '#C084FC' }}>{progress}%</span>
                </div>
                <div style={{
                  width: '100%', height: '6px', borderRadius: '3px',
                  background: 'rgba(168, 85, 247, 0.1)', overflow: 'hidden',
                }}>
                  <motion.div
                    style={{
                      height: '100%', borderRadius: '3px',
                      background: 'linear-gradient(90deg, var(--neon-violet), var(--neon-purple), var(--neon-cyan))',
                      boxShadow: '0 0 15px rgba(168, 85, 247, 0.5)',
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                  />
                </div>
                <div style={{
                  marginTop: '1rem', fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.6rem', opacity: 0.5, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem',
                  textTransform: 'uppercase', color: 'var(--text-muted)',
                }}>
                  <span>{'>'} Running checksum...</span>
                  <span>{'>'} Analyzing metadata...</span>
                  <span>{'>'} Contacting auditor...</span>
                  <span>{'>'} Verifying IP...</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Protocols card */}
          <div className="glass-card-static" style={{ padding: '1.5rem' }}>
            <h3 style={{
              fontWeight: 900, textTransform: 'uppercase', marginBottom: '1rem',
              display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem',
            }}>
              <ShieldAlert size={18} color="#EF4444" />
              Forensic Protocols
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                'AI-Powered Fingerprint Matching (Watchtower-v4)',
                'Decentralized Truth Verification (Auditor Consensus)',
                'Real-time Algorand Asset Registration',
              ].map((item, i) => (
                <li key={i} style={{
                  display: 'flex', gap: '0.75rem', fontWeight: 700,
                  fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '-0.01em',
                  color: 'var(--text-main)',
                }}>
                  <ChevronRight size={14} color="#C084FC" style={{ flexShrink: 0, marginTop: '2px' }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== RIGHT COLUMN: Results Console ===== */}
        <div className="lg:col-span-7">
          <div className="glass-card-static" style={{ minHeight: '500px', overflow: 'hidden' }}>
            {/* Console header */}
            <div style={{
              background: 'rgba(10, 10, 25, 0.9)', padding: '1rem 1.25rem',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              borderBottom: '1px solid rgba(168,85,247,0.12)', borderRadius: '16px 16px 0 0',
            }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22C55E' }} />
              </div>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem',
                textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-dim)',
              }}>
                OUTPUT_LOGS // SESSION: {new Date().toLocaleTimeString()}
              </span>
            </div>

            <div style={{ padding: '2rem' }}>
              {/* Empty state */}
              {!analysis && !loading && (
                <div style={{
                  height: '400px', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <div style={{
                    border: '2px solid rgba(168, 85, 247, 0.15)',
                    padding: '3rem', borderRadius: '50%', marginBottom: '1.5rem',
                    boxShadow: '0 0 40px rgba(168, 85, 247, 0.05)',
                  }}>
                    <Cpu size={64} color="#3d3d5c" />
                  </div>
                  <p style={{
                    fontWeight: 900, fontSize: '1.25rem', textTransform: 'uppercase',
                    letterSpacing: '-0.02em', color: 'var(--text-dim)',
                  }}>
                    Waiting for forensic data...
                  </p>
                  <p style={{
                    fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase',
                    marginTop: '0.5rem', letterSpacing: '0.15em', color: 'var(--text-dim)',
                  }}>
                    Upload a file to begin the verification sequence
                  </p>
                </div>
              )}

              {/* Results */}
              {analysis && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  {/* Status Banner */}
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '1.5rem',
                    padding: '1.5rem', borderRadius: '14px',
                    background: analysis.status === 'REJECTED'
                      ? 'rgba(239, 68, 68, 0.08)'
                      : 'rgba(34, 197, 94, 0.08)',
                    border: `1px solid ${analysis.status === 'REJECTED' ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.2)'}`,
                    boxShadow: analysis.status === 'REJECTED'
                      ? '0 0 30px rgba(239,68,68,0.1)'
                      : '0 0 30px rgba(34,197,94,0.1)',
                  }}>
                    <div style={{
                      padding: '1rem', borderRadius: '12px',
                      background: analysis.status === 'REJECTED'
                        ? 'rgba(239, 68, 68, 0.15)'
                        : 'rgba(34, 197, 94, 0.15)',
                      border: `1px solid ${analysis.status === 'REJECTED' ? 'rgba(239,68,68,0.3)' : 'rgba(34,197,94,0.3)'}`,
                    }}>
                      {analysis.status === 'REJECTED'
                        ? <ShieldAlert size={40} color="#f87171" />
                        : <ShieldCheck size={40} color="#4ade80" />
                      }
                    </div>
                    <div>
                      <h2 style={{
                        fontSize: '1.75rem', fontWeight: 900, textTransform: 'uppercase',
                        lineHeight: 1, letterSpacing: '-0.03em',
                        color: analysis.status === 'REJECTED' ? '#f87171' : '#4ade80',
                      }}>
                        {statusText}
                      </h2>
                      <p style={{
                        fontWeight: 700, fontSize: '0.65rem', textTransform: 'uppercase',
                        letterSpacing: '0.1em', marginTop: '0.25rem', color: 'var(--text-dim)',
                      }}>
                        Status ID: {analysis.blockchain?.asset_id ?? 'UNKNOWN'}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div style={{
                      padding: '1.25rem', borderRadius: '12px',
                      background: 'rgba(168, 85, 247, 0.08)',
                      border: '1px solid rgba(168, 85, 247, 0.15)',
                    }}>
                      <p style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', color: '#C084FC', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>
                        Primary Evidence
                      </p>
                      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', lineHeight: 1.6, fontStyle: 'italic', color: 'var(--text-muted)' }}>
                        &quot;{analysis.watchtower?.reasoning || 'No reasoning provided'}&quot;
                      </p>
                    </div>
                    <div style={{
                      padding: '1.25rem', borderRadius: '12px',
                      background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    }}>
                      <div>
                        <p style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>
                          {analysis.blockchain?.method === 'signed_hash' ? 'Cryptographic Proof Hash' : 'Algorand TX Hash'}
                        </p>
                        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', wordBreak: 'break-all', lineHeight: 1.4, color: 'var(--text-muted)' }}>
                          {analysis.blockchain?.tx_hash ?? 'N/A'}
                        </p>
                      </div>
                      <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Database size={12} color="#C084FC" />
                          <span style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                            {analysis.blockchain?.method === 'signed_hash' ? 'MongoDB (Fallback)' : 'Algorand Testnet'}
                          </span>
                        </div>
                        {analysis.blockchain?.explorer_url && (
                          <a
                            href={analysis.blockchain.explorer_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="neon-btn btn-primary"
                            style={{ fontSize: '0.55rem', padding: '0.3rem 0.6rem', borderRadius: '8px', textDecoration: 'none', gap: '0.25rem' }}
                          >
                            VIEW ON LORA <ExternalLink size={10} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Console Log */}
                  <div style={{ borderTop: '1px solid rgba(168,85,247,0.1)', paddingTop: '1.5rem' }}>
                    <p style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Search size={14} />
                      Detailed Consensus Report
                    </p>
                    <div style={{
                      background: 'rgba(5, 5, 16, 0.8)', padding: '1rem', borderRadius: '10px',
                      border: '1px solid rgba(168, 85, 247, 0.1)',
                      fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem',
                      maxHeight: '8rem', overflowY: 'auto',
                    }}>
                      <p style={{ opacity: 0.4, marginBottom: '0.25rem' }}>
                        [{new Date().toISOString()}] INITIALIZING_AUDIT...
                      </p>
                      <p style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                        {'>>'} WATCHTOWER ANALYSIS: {analysis.watchtower?.reasoning || 'No analysis available'}
                      </p>
                      <p style={{ color: '#C084FC', marginBottom: '0.25rem', fontWeight: 700 }}>
                        {'>>'} AUDITOR_VOTE: {analysis.auditor?.status === 'flagged' ? 'FLAG' : 'APPROVE'}
                      </p>
                      <p style={{ color: '#06B6D4', fontWeight: 700 }}>
                        {'>>'} MINTING_ASA_ID: SUCCESS
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TerminalPage;
