import React from 'react';
import { Layers, Cpu, Database, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.grid}>
          <div style={{ gridColumn: 'span 2' }}>
            <div style={styles.brandGroup}>
              <div style={styles.iconBox}>
                <Layers size={20} color="#00F2FE" />
              </div>
              <span style={styles.title}>ROGII Subsurface AI</span>
            </div>
            <p style={styles.desc}>
              An end-to-end Machine Learning solution for True Vertical Thickness (TVT) prediction in geosteering, powered by XGBoost, FastAPI, and React.
            </p>
            <div style={styles.tagList}>
              <span className="badge badge-cyan"><Cpu size={12} /> XGBoost Engine</span>
              <span className="badge badge-purple"><Database size={12} /> Fast API Served</span>
              <span className="badge badge-emerald"><CheckCircle2 size={12} /> R² = 0.9976</span>
            </div>
          </div>

          <div>
            <h4 style={styles.heading}>Core Architecture</h4>
            <ul style={styles.list}>
              <li>Kaggle Notebook EDA</li>
              <li>Data Cleaning & Scaling</li>
              <li>Model Benchmark Suite</li>
              <li>RandomizedSearchCV</li>
            </ul>
          </div>

          <div>
            <h4 style={styles.heading}>Evaluated Models</h4>
            <ul style={styles.list}>
              <li>XGBoost Regressor (Best)</li>
              <li>Random Forest Regressor</li>
              <li>LightGBM Regressor</li>
              <li>Linear Regression</li>
            </ul>
          </div>
        </div>

        <div style={styles.bottom}>
          <span>© {new Date().getFullYear()} ROGII Project — Computational Intelligence & TVT Geosteering</span>
          <span style={{ color: '#64748B' }}>Built with React, FastAPI & Recharts</span>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: 'rgba(7, 10, 16, 0.95)',
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    padding: '3rem 1.5rem 1.5rem 1.5rem',
    marginTop: '4rem',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '2.5rem',
    marginBottom: '2.5rem',
  },
  brandGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '0.75rem',
  },
  iconBox: {
    width: '34px',
    height: '34px',
    borderRadius: '8px',
    background: 'rgba(0, 242, 254, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#F8FAFC',
    fontWeight: '700',
    fontSize: '1.1rem',
  },
  desc: {
    color: '#94A3B8',
    fontSize: '0.88rem',
    lineHeight: '1.5',
    marginBottom: '1rem',
  },
  tagList: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  heading: {
    color: '#F8FAFC',
    fontSize: '0.95rem',
    fontWeight: '600',
    marginBottom: '1rem',
    letterSpacing: '0.02em',
  },
  list: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    color: '#64748B',
    fontSize: '0.85rem',
  },
  bottom: {
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.8rem',
    color: '#64748B',
    flexWrap: 'wrap',
    gap: '1rem',
  }
};
