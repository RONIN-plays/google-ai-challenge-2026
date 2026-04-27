import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroIntro from './components/HeroIntro';
import TerminalPage from './pages/TerminalPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import OrgPortal from './pages/OrgPortal';
import WorkflowPage from './pages/WorkflowPage';
import './index.css';

const ProtectedRoute = ({ children, role }: { children: React.ReactNode; role?: string }) => {
  const userRole = localStorage.getItem('user_role');
  if (!userRole) return <Navigate to="/login" replace />;
  if (role && userRole !== role) return <Navigate to="/" replace />;
  return <>{children}</>;
};

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    return !sessionStorage.getItem('intro_seen');
  });

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem('intro_seen', 'true');
  };

  return (
    <Router>
      <div style={{ minHeight: '100vh', background: 'var(--bg-color)', color: 'var(--text-main)', fontFamily: 'Inter, sans-serif' }}>
        {/* Animated neon grid background */}
        <div className="grid-bg" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }} />

        {/* 3D Intro Animation */}
        {showIntro && <HeroIntro onComplete={handleIntroComplete} />}

        <Navbar />

        <main style={{ position: 'relative', zIndex: 1 }}>
          <Routes>
            {/* Workflow is now the landing page */}
            <Route path="/" element={<WorkflowPage />} />
            <Route path="/terminal" element={<TerminalPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/org"
              element={
                <ProtectedRoute role="org">
                  <OrgPortal />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        {/* System status footer */}
        <footer style={{
          position: 'fixed', bottom: '1rem', right: '1rem', zIndex: 50,
          pointerEvents: 'none', opacity: 0.3, textAlign: 'right',
          fontFamily: 'JetBrains Mono, monospace', fontSize: '10px',
          fontWeight: 700, textTransform: 'uppercase', lineHeight: 1.6,
          color: 'var(--neon-purple)',
        }}>
          <p>AEGISNET-X v2.04</p>
          <p>ENCRYPTION: ACTIVE</p>
          <p>NODES: CONNECTED</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
