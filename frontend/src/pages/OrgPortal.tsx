import React, { useState } from 'react';
import { 
  Settings, 
  FileCheck, 
  Bell, 
  Globe, 
  Shield, 
  ArrowRight,
  Plus,
  Info
} from 'lucide-react';
import { motion } from 'framer-motion';

const OrgPortal = () => {
  const [activeTab, setActiveTab] = useState('assets');

  const assets = [
    { name: 'FIFA_WC_HIGHLIGHTS_01', type: 'VIDEO', status: 'PROTECTED', date: '2026-04-20' },
    { name: 'PREMIER_LEAGUE_LOGO_FINAL', type: 'IMAGE', status: 'AUTHENTICATED', date: '2026-04-22' },
  ];

  const sidebarItems = [
    { id: 'assets', label: 'MY ASSETS', icon: FileCheck },
    { id: 'security', label: 'SECURITY CFG', icon: Shield },
    { id: 'alerts', label: 'NOTIFICATIONS', icon: Bell },
    { id: 'global', label: 'GLOBAL REACH', icon: Globe },
    { id: 'settings', label: 'PREFERENCES', icon: Settings },
  ];

  return (
    <div className="page-wrapper" style={{ maxWidth: '1280px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', gap: '1.5rem' }}>
        <div>
          <div style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(168, 85, 247, 0.1))',
            border: '1px solid rgba(168, 85, 247, 0.25)',
            borderRadius: '6px', padding: '0.25rem 0.75rem',
            fontWeight: 800, fontSize: '0.6rem', letterSpacing: '0.1em',
            textTransform: 'uppercase', color: '#C084FC',
            marginBottom: '0.5rem',
          }}>
            ORGANIZATION_PARTNER
          </div>
          <h1 style={{
            fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
            fontWeight: 900, textTransform: 'uppercase', lineHeight: 1, letterSpacing: '-0.04em',
          }}>
            ORG <span className="gradient-text">PORTAL</span>
          </h1>
          <p style={{
            marginTop: '0.5rem', color: 'var(--text-muted)', fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.75rem',
          }}>
            ASSET MANAGEMENT & PROTECTION HUB // FIFA.ORG
          </p>
        </div>
        <button className="neon-btn btn-primary" style={{ fontSize: '0.75rem', gap: '0.5rem' }}>
          <Plus size={18} /> REGISTER NEW MEDIA
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-3" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {sidebarItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', padding: '0.875rem 1rem',
                  borderRadius: '12px', fontWeight: 800, fontSize: '0.7rem',
                  textTransform: 'uppercase', letterSpacing: '0.03em',
                  cursor: 'pointer',
                  background: isActive ? 'rgba(168, 85, 247, 0.12)' : 'transparent',
                  color: isActive ? '#C084FC' : 'var(--text-muted)',
                  border: isActive ? '1px solid rgba(168, 85, 247, 0.25)' : '1px solid transparent',
                  boxShadow: isActive ? '0 0 15px rgba(168, 85, 247, 0.1)' : 'none',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(168, 85, 247, 0.06)';
                    (e.currentTarget as HTMLElement).style.color = '#C084FC';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                  }
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <item.icon size={18} />
                  {item.label}
                </div>
                <ArrowRight size={14} style={{ opacity: isActive ? 1 : 0, transition: 'opacity 0.2s' }} />
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9">
          <div style={{
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(168, 85, 247, 0.12)',
            borderRadius: '16px', overflow: 'hidden',
          }}>
            {/* Content header */}
            <div style={{
              background: 'rgba(10, 10, 25, 0.9)',
              padding: '1rem 1.5rem',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              borderBottom: '1px solid rgba(168, 85, 247, 0.1)',
            }}>
              <span style={{
                fontWeight: 900, fontSize: '0.65rem', letterSpacing: '0.1em',
                textTransform: 'uppercase', fontStyle: 'italic', color: '#C084FC',
              }}>
                ACTIVE_ASSET_REPOSITORY
              </span>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem',
                color: 'var(--text-dim)',
              }}>
                TOTAL: {assets.length}
              </span>
            </div>

            <div style={{ padding: '2rem' }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {assets.map((asset, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    style={{
                      padding: '1.5rem', borderRadius: '14px',
                      background: 'rgba(10, 10, 30, 0.6)',
                      border: '1px solid rgba(168, 85, 247, 0.1)',
                      position: 'relative',
                      transition: 'all 0.3s ease',
                      cursor: 'default',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.3)';
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 0 25px rgba(168, 85, 247, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.1)';
                      (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                    }}
                  >
                    <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                      <div style={{
                        background: 'rgba(34, 197, 94, 0.15)',
                        border: '1px solid rgba(34, 197, 94, 0.3)',
                        borderRadius: '8px', padding: '0.375rem',
                        boxShadow: '0 0 10px rgba(34, 197, 94, 0.2)',
                      }}>
                        <FileCheck size={14} color="#4ade80" />
                      </div>
                    </div>

                    <p style={{
                      fontSize: '0.6rem', fontWeight: 800, color: '#C084FC',
                      textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.25rem',
                    }}>
                      {asset.type} // {asset.date}
                    </p>
                    <h3 style={{
                      fontSize: '1.25rem', fontWeight: 900, textTransform: 'uppercase',
                      letterSpacing: '-0.02em', marginBottom: '1.25rem',
                      fontFamily: "'Outfit', sans-serif",
                    }}>
                      {asset.name}
                    </h3>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        className="neon-btn btn-primary"
                        style={{ flex: 1, fontSize: '0.6rem', padding: '0.5rem 0.75rem', borderRadius: '8px' }}
                      >
                        VIEW ON-CHAIN
                      </button>
                      <button style={{
                        padding: '0.5rem 0.75rem', borderRadius: '8px',
                        background: 'rgba(168, 85, 247, 0.08)',
                        border: '1px solid rgba(168, 85, 247, 0.15)',
                        color: '#C084FC', cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}>
                        <Settings size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))}

                {/* Add New CTA */}
                <div
                  style={{
                    padding: '1.5rem', borderRadius: '14px',
                    border: '2px dashed rgba(168, 85, 247, 0.15)',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    textAlign: 'center', cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    minHeight: '180px',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.35)';
                    (e.currentTarget as HTMLElement).style.background = 'rgba(168, 85, 247, 0.04)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(168, 85, 247, 0.15)';
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }}
                >
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    border: '1px solid rgba(168, 85, 247, 0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '1rem',
                    background: 'rgba(168, 85, 247, 0.05)',
                  }}>
                    <Plus size={22} color="#C084FC" />
                  </div>
                  <p style={{
                    fontWeight: 800, textTransform: 'uppercase',
                    fontSize: '0.65rem', letterSpacing: '0.1em',
                    color: 'var(--text-dim)',
                  }}>
                    Add Placeholder Asset
                  </p>
                </div>
              </div>

              {/* Security Advisory */}
              <div style={{
                marginTop: '3rem', padding: '1.5rem', borderRadius: '14px',
                background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.12), rgba(6, 182, 212, 0.06))',
                border: '1px solid rgba(168, 85, 247, 0.15)',
                boxShadow: '0 0 30px rgba(168, 85, 247, 0.05)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{
                    padding: '0.625rem', borderRadius: '10px',
                    background: 'rgba(168, 85, 247, 0.1)',
                    border: '1px solid rgba(168, 85, 247, 0.2)',
                  }}>
                    <Info size={20} color="#C084FC" />
                  </div>
                  <div>
                    <h4 style={{
                      fontWeight: 900, fontSize: '1.1rem', textTransform: 'uppercase',
                      fontStyle: 'italic', fontFamily: "'Outfit', sans-serif",
                    }}>
                      Security Protocol V4.2
                    </h4>
                    <p style={{
                      fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase',
                      letterSpacing: '0.1em', color: 'var(--text-dim)',
                    }}>
                      Automated asset scanning enabled globally
                    </p>
                  </div>
                </div>
                <p style={{
                  fontSize: '0.8rem', fontWeight: 600, lineHeight: 1.7,
                  color: 'var(--text-muted)',
                }}>
                  Your organization's media assets are currently being monitored across 1,400+ digital platforms. 
                  Any unauthorized redistribution will be flagged and reported to the system admin immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrgPortal;
