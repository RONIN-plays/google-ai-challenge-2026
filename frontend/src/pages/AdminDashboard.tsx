import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  ShieldAlert, 
  ShieldCheck, 
  History, 
  Search,
  ArrowUpRight,
  Filter,
  Download,
  ExternalLink,
  Activity
} from 'lucide-react';

const AdminDashboard = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const response = await axios.get('http://localhost:8000/assets');
        setAssets(response.data);
      } catch (error) {
        console.error('Failed to fetch assets', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAssets();
  }, []);

  const stats = [
    { label: 'TOTAL ASSETS', value: assets.length, icon: Activity, color: '#C084FC', glow: 'rgba(192, 132, 252, 0.2)' },
    { label: 'FLAGGED MEDIA', value: assets.filter((a: any) => a.status === 'REJECTED').length, icon: ShieldAlert, color: '#f87171', glow: 'rgba(248, 113, 113, 0.2)' },
    { label: 'AUTHENTIC', value: assets.filter((a: any) => a.status === 'APPROVED').length, icon: ShieldCheck, color: '#4ade80', glow: 'rgba(74, 222, 128, 0.2)' },
    { label: 'BLOCKCHAIN MINTS', value: assets.filter((a: any) => a.blockchain?.method === 'on_chain').length, icon: History, color: '#06B6D4', glow: 'rgba(6, 182, 212, 0.2)' },
  ];

  return (
    <div className="page-wrapper" style={{ maxWidth: '1280px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', gap: '1.5rem' }}>
        <div>
          <div style={{
            display: 'inline-block', background: 'rgba(168, 85, 247, 0.1)',
            border: '1px solid rgba(168, 85, 247, 0.2)', borderRadius: '6px',
            padding: '0.25rem 0.75rem', fontWeight: 800, fontSize: '0.6rem',
            letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C084FC',
            marginBottom: '0.5rem',
          }}>
            ADMIN_ACCESS_LEVEL_4
          </div>
          <h1 style={{
            fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
            fontWeight: 900, textTransform: 'uppercase', lineHeight: 1, letterSpacing: '-0.04em',
          }}>
            AUDIT <span className="gradient-text">HUB</span>
          </h1>
          <p style={{
            marginTop: '0.5rem', color: 'var(--text-muted)', fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.75rem',
          }}>
            CENTRAL REGISTRY MONITORING // GLOBAL IP ENFORCEMENT
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="neon-btn btn-secondary" style={{ fontSize: '0.7rem' }}>
            <Download size={16} /> EXPORT LOGS
          </button>
          <button className="neon-btn btn-primary" style={{ fontSize: '0.7rem' }}>
            <BarChart3 size={16} /> SYSTEM HEALTH
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" style={{ marginBottom: '3rem' }}>
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            style={{
              background: 'var(--glass-bg)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(168, 85, 247, 0.1)',
              borderRadius: '16px',
              padding: '1.5rem',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = `${stat.color}40`;
              (e.currentTarget as HTMLElement).style.boxShadow = `0 0 25px ${stat.glow}`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.1)';
              (e.currentTarget as HTMLElement).style.boxShadow = 'none';
            }}
          >
            {/* Top accent line */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
              background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)`,
              opacity: 0.5,
            }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{
                padding: '0.625rem', borderRadius: '10px',
                background: `${stat.color}12`,
                border: `1px solid ${stat.color}25`,
              }}>
                <stat.icon size={20} color={stat.color} />
              </div>
              <ArrowUpRight size={16} color="var(--text-dim)" />
            </div>
            <p style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '0.25rem', color: '#fff' }}>
              {stat.value}
            </p>
            <p style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-dim)' }}>
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Registry Table */}
      <div style={{
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(168, 85, 247, 0.12)',
        borderRadius: '16px',
        overflow: 'hidden',
      }}>
        {/* Table header bar */}
        <div style={{
          background: 'rgba(10, 10, 25, 0.9)',
          padding: '1rem 1.5rem',
          display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem',
          borderBottom: '1px solid rgba(168, 85, 247, 0.1)',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            color: '#C084FC', fontWeight: 800, textTransform: 'uppercase',
            letterSpacing: '0.1em', fontSize: '0.65rem',
          }}>
            <History size={14} />
            GLOBAL_ASSET_REGISTRY.DB
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ position: 'relative' }}>
              <Search size={14} color="#3d3d5c" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="SEARCH_BY_TX_HASH..."
                className="neon-input"
                style={{
                  fontSize: '0.65rem', fontFamily: "'JetBrains Mono', monospace",
                  textTransform: 'uppercase', paddingLeft: '2.25rem',
                  padding: '0.5rem 0.75rem 0.5rem 2.25rem',
                  width: '16rem', borderRadius: '8px',
                }}
              />
            </div>
            <button style={{
              padding: '0.5rem', borderRadius: '8px',
              background: 'rgba(168, 85, 247, 0.08)',
              border: '1px solid rgba(168, 85, 247, 0.15)',
              color: 'var(--text-muted)', cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}>
              <Filter size={16} />
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(168, 85, 247, 0.1)' }}>
                {['TIMESTAMP', 'ASSET_IDENTIFIER', 'VERDICT', 'HASH / TX_ID', 'ACTION'].map((h) => (
                  <th key={h} style={{
                    padding: '1rem 1.25rem', fontWeight: 800,
                    textTransform: 'uppercase', fontSize: '0.6rem',
                    letterSpacing: '0.1em', color: 'var(--text-dim)',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {assets.length > 0 ? assets.map((asset: any, idx) => (
                <tr
                  key={idx}
                  style={{
                    borderBottom: '1px solid rgba(168, 85, 247, 0.06)',
                    transition: 'background 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(168, 85, 247, 0.04)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }}
                >
                  <td style={{ padding: '1rem 1.25rem', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {new Date(asset.timestamp || Date.now()).toLocaleString()}
                  </td>
                  <td style={{ padding: '1rem 1.25rem', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', fontStyle: 'italic', letterSpacing: '-0.02em' }}>
                    {asset.blockchain?.asset_id || (asset.asset_hash ? asset.asset_hash.substring(0, 8) : 'U-MEDIA-77')}
                  </td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <span className={asset.status === 'REJECTED' ? 'badge-flagged' : 'badge-verified'}>
                      {asset.status === 'REJECTED' ? <ShieldAlert size={10} /> : <ShieldCheck size={10} />}
                      {asset.status === 'REJECTED' ? 'FLAGGED' : 'VERIFIED'}
                    </span>
                  </td>
                  <td style={{
                    padding: '1rem 1.25rem', fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.6rem', color: 'var(--text-dim)', maxWidth: '200px',
                  }}>
                    <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {asset.blockchain?.tx_hash || 'N/A'}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <button style={{
                      padding: '0.4rem', borderRadius: '8px',
                      background: 'rgba(168, 85, 247, 0.1)',
                      border: '1px solid rgba(168, 85, 247, 0.2)',
                      color: '#C084FC', cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background = 'rgba(168, 85, 247, 0.2)';
                        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 15px rgba(168, 85, 247, 0.2)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = 'rgba(168, 85, 247, 0.1)';
                        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                      }}
                    >
                      <ExternalLink size={14} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} style={{
                    padding: '3rem', textAlign: 'center',
                    color: 'var(--text-dim)', fontWeight: 800,
                    textTransform: 'uppercase', fontStyle: 'italic',
                    letterSpacing: '0.1em', fontSize: '0.8rem',
                  }}>
                    No registry data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
