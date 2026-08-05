import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Layers, Activity, Sliders, History, BarChart3, Radio } from 'lucide-react';
import axios from 'axios';

export default function Navbar() {
  const [apiOnline, setApiOnline] = useState(null);

  useEffect(() => {
    const checkApi = async () => {
      try {
        await axios.get('http://127.0.0.1:8000/', { timeout: 2000 });
        setApiOnline(true);
      } catch (err) {
        setApiOnline(false);
      }
    };
    checkApi();
    const interval = setInterval(checkApi, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <NavLink to="/" style={styles.brand}>
          <div style={styles.logoIcon}>
            <Layers size={22} color="#00F2FE" />
          </div>
          <div>
            <span style={styles.brandTitle}>ROGII <span className="gradient-text">Subsurface AI</span></span>
            <div style={styles.brandSubtitle}>TVT Geosteering & Analytics</div>
          </div>
        </NavLink>

        <nav style={styles.navLinks}>
          <NavLink to="/" end style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}>
            <Activity size={16} /> Home
          </NavLink>
          <NavLink to="/about" style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}>
            <Layers size={16} /> About
          </NavLink>
          <NavLink to="/prediction" style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}>
            <Sliders size={16} /> Prediction
          </NavLink>
          <NavLink to="/history" style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}>
            <History size={16} /> History
          </NavLink>
          <NavLink to="/dashboard" style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}>
            <BarChart3 size={16} /> Dashboard
          </NavLink>
        </nav>

        <div style={styles.statusBadge}>
          <Radio size={14} color={apiOnline ? '#10B981' : '#F59E0B'} className="animate-pulse-glow" />
          <span style={{ color: apiOnline ? '#10B981' : '#F59E0B', fontSize: '0.8rem', fontWeight: 600 }}>
            {apiOnline === null ? 'FastAPI Connecting...' : apiOnline ? 'FastAPI Online' : 'Simulation Mode'}
          </span>
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    background: 'rgba(11, 15, 23, 0.85)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0.9rem 1.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
  },
  logoIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    background: 'rgba(0, 242, 254, 0.1)',
    border: '1px solid rgba(0, 242, 254, 0.25)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    color: '#F8FAFC',
    fontWeight: '700',
    fontSize: '1.15rem',
    letterSpacing: '-0.02em',
  },
  brandSubtitle: {
    color: '#64748B',
    fontSize: '0.72rem',
    fontWeight: '500',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(17, 24, 39, 0.5)',
    padding: '0.3rem 0.5rem',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  link: {
    color: '#94A3B8',
    textDecoration: 'none',
    fontSize: '0.88rem',
    fontWeight: '500',
    padding: '0.5rem 0.9rem',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    transition: 'all 0.2s ease',
  },
  activeLink: {
    color: '#00F2FE',
    background: 'rgba(0, 242, 254, 0.1)',
    fontWeight: '600',
  },
  statusBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(15, 23, 42, 0.8)',
    padding: '0.4rem 0.8rem',
    borderRadius: '9999px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  }
};
