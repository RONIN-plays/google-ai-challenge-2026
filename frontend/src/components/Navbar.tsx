import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, Terminal, LogOut, Settings, Wallet, Activity, CheckCircle2, Home } from 'lucide-react';
import { useLute } from '../hooks/useLute';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

const Navbar = () => {
  const location = useLocation();
  const userRole = localStorage.getItem('user_role');
  const { address, isConnecting, connect, disconnect, isConnected } = useLute();

  const navItems = [
    { name: 'HOME', path: '/', icon: Home },
    ...(userRole ? [{ name: 'TERMINAL', path: '/terminal', icon: Terminal }] : []),
    ...(userRole === 'admin' ? [{ name: 'AUDIT HUB', path: '/admin', icon: LayoutDashboard }] : []),
    ...(userRole === 'org' ? [{ name: 'ORG PORTAL', path: '/org', icon: Settings }] : []),
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('user_role');
      window.location.href = '/login';
    } catch (error) {
      console.error('Error signing out', error);
    }
  };

  const handleWalletAction = () => {
    if (isConnected) {
      if (window.confirm('Disconnect Lute Wallet?')) {
        disconnect();
      }
    } else {
      connect();
    }
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      padding: '0.75rem 1rem',
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(10, 10, 25, 0.8)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(168, 85, 247, 0.12)',
        borderRadius: '16px',
        padding: '0.625rem 1.25rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.3), rgba(168, 85, 247, 0.1))',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            borderRadius: '10px',
            padding: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(168, 85, 247, 0.2)',
          }}>
            <Shield size={24} color="#C084FC" />
          </div>
          <div>
            <span style={{
              display: 'block', fontSize: '1.25rem', fontWeight: 900,
              fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.03em',
              lineHeight: 1, color: '#fff',
            }}>
              AEGIS<span style={{
                background: 'linear-gradient(135deg, #C084FC, #06B6D4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>NET</span>
            </span>
            <span style={{
              display: 'block', fontSize: '0.55rem', fontWeight: 700,
              color: '#6b6b8d', letterSpacing: '0.15em', textTransform: 'uppercase',
            }}>
              Forensic Defense v2.0
            </span>
          </div>
        </Link>

        {/* Nav + Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {/* Nav Links */}
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: '0.25rem' }}>
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.5rem 1rem', borderRadius: '10px',
                    fontWeight: 800, fontSize: '0.7rem', textTransform: 'uppercase',
                    letterSpacing: '0.05em', textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    background: isActive ? 'rgba(168, 85, 247, 0.15)' : 'transparent',
                    color: isActive ? '#C084FC' : '#6b6b8d',
                    border: isActive ? '1px solid rgba(168, 85, 247, 0.3)' : '1px solid transparent',
                    boxShadow: isActive ? '0 0 15px rgba(168, 85, 247, 0.15)' : 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.color = '#C084FC';
                      (e.currentTarget as HTMLElement).style.background = 'rgba(168, 85, 247, 0.08)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.color = '#6b6b8d';
                      (e.currentTarget as HTMLElement).style.background = 'transparent';
                    }
                  }}
                >
                  <item.icon size={16} />
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Divider */}
          <div style={{ width: '1px', height: '24px', background: 'rgba(168, 85, 247, 0.15)', margin: '0 0.5rem' }} />

          {/* Auth area */}
          {userRole ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                onClick={handleWalletAction}
                disabled={isConnecting}
                className="hidden lg:flex"
                style={{
                  alignItems: 'center', gap: '0.5rem',
                  padding: '0.5rem 1rem', borderRadius: '10px',
                  fontWeight: 800, fontSize: '0.65rem', textTransform: 'uppercase',
                  letterSpacing: '0.05em', cursor: 'pointer',
                  background: isConnected ? 'rgba(34, 197, 94, 0.15)' : 'rgba(168, 85, 247, 0.1)',
                  color: isConnected ? '#4ade80' : '#C084FC',
                  border: `1px solid ${isConnected ? 'rgba(34, 197, 94, 0.3)' : 'rgba(168, 85, 247, 0.25)'}`,
                  transition: 'all 0.3s ease',
                }}
              >
                {isConnecting ? (
                  <Activity className="animate-spin" size={14} />
                ) : isConnected ? (
                  <CheckCircle2 size={14} />
                ) : (
                  <Wallet size={14} />
                )}
                {isConnecting
                  ? 'CONNECTING...'
                  : isConnected
                    ? `${address?.substring(0, 6)}...${address?.substring(address!.length - 4)}`
                    : 'LUTE WALLET'}
              </button>
              <button
                onClick={handleLogout}
                title="LOGOUT"
                style={{
                  padding: '0.5rem', borderRadius: '10px',
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  color: '#f87171', cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex', alignItems: 'center',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(239, 68, 68, 0.25)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 15px rgba(239, 68, 68, 0.3)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(239, 68, 68, 0.12)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="neon-btn btn-primary"
              style={{ fontSize: '0.7rem', padding: '0.5rem 1.25rem', textDecoration: 'none' }}
            >
              AUTHORIZE ACCESS
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
