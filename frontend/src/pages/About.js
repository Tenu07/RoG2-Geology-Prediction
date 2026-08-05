import React, { useState } from 'react';
import { Database, Cpu, ChevronDown, ChevronUp, FileText, GitBranch } from 'lucide-react';

export default function About() {
  const [activePhase, setActivePhase] = useState(null);

  const togglePhase = (index) => {
    setActivePhase(activePhase === index ? null : index);
  };

  const columnsInfo = [
    { name: 'MD', unit: 'ft', desc: 'Measured Depth along the well trajectory from surface to total depth.' },
    { name: 'X', unit: 'ft', desc: 'Easting spatial coordinate in the local grid projection system.' },
    { name: 'Y', unit: 'ft', desc: 'Northing spatial coordinate in the local grid projection system.' },
    { name: 'Z', unit: 'ft', desc: 'True Vertical Depth (TVD) relative to sea level or rotary table datum.' },
    { name: 'GR', unit: 'API', desc: 'Gamma Ray log reading indicating formation radioactivity & shale volume.' },
    { name: 'typewell_TVT_match', unit: 'ft', desc: 'GR-matched True Vertical Thickness derived from offset reference typewell.' },
    { name: 'MD_norm', unit: '0 to 1', desc: 'Normalized Measured Depth parameter scaled within each individual well run.' },
    { name: 'GR_rolling_mean', unit: 'API', desc: '5-point rolling average window of Gamma Ray logs to filter measurement noise.' },
  ];

  const phases = [
    { num: 'Phase 1', title: 'Project Introduction & Notebook Setup', content: 'Environment configuration, library imports (Pandas, Scikit-Learn, XGBoost, Joblib), dataset loading, and preliminary structural inspection.' },
    { num: 'Phase 2', title: 'Exploratory Data Analysis (EDA)', content: 'Shape inspection, schema analysis, missing value detection, summary statistics, histograms, correlation heatmaps, target TVT distribution, pairplots, and outlier detection with 15+ diagnostic figures.' },
    { num: 'Phase 3', title: 'Data Cleaning & Feature Engineering', content: 'Handling missing values, scaling feature ranges, encoding structural variables, and constructing engineered features (MD_norm and 5-point GR rolling means).' },
    { num: 'Phase 4', title: 'Multi-Model Benchmark Building', content: 'Comparative training across Linear Regression, Random Forest, XGBoost, and LightGBM models to evaluate non-linear subsurface spatial relationships.' },
    { num: 'Phase 5', title: 'Hyperparameter Tuning', content: 'Optimizing tree depth, learning rate, subsample ratios, and estimator counts using RandomizedSearchCV rather than manual parameter guessing.' },
    { num: 'Phase 6', title: 'Model Evaluation & Error Diagnostics', content: 'Generating statistical metric metrics (RMSE, MAE, R²), residual error plots, predicted vs. actual correlation plots, and feature importance rankings.' },
    { num: 'Phase 7', title: 'Kaggle Competition Submission', content: 'Generating submission.csv, uploading predictions to Kaggle, validating public leaderboard performance, and taking screenshot evidence.' },
    { num: 'Phase 8', title: 'Model Serialization & Export', content: 'Exporting optimized XGBoost model binary (final_model_deploy.pkl) along with StandardScaler (scaler.pkl) and feature column definitions.' },
    { num: 'Phase 9', title: 'FastAPI Backend API Construction', content: 'Creating Python FastAPI application serving /predict endpoint, enabling cross-origin CORS requests, and parsing incoming JSON requests via Pydantic schema.' },
    { num: 'Phase 10', title: 'MERN / React Web Application', content: 'Building full multi-page frontend (Home, About, Prediction form, History tracking, Dashboard) with real-time Axios communication and obsidian dark theme.' },
    { num: 'Phase 11', title: 'Final Report & Technical Synthesis', content: 'Comprehensive academic documentation covering Computational Intelligence, Literature Review, EDA findings, System Design, Results analysis, and Critical Evaluation.' },
  ];

  return (
    <div style={styles.page}>
      <header style={{ marginBottom: '2.5rem' }}>
        <div className="badge badge-purple" style={{ marginBottom: '0.75rem' }}>
          <FileText size={14} /> Methodology & Project Architecture
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          About <span className="gradient-text-purple">ROGII TVT Geosteering</span>
        </h1>
        <p style={{ color: '#94A3B8', fontSize: '1.05rem', maxWidth: '750px' }}>
          Detailed technical breakdown of well log dataset features, model selection rationale, and the 11-phase development roadmap.
        </p>
      </header>

      {/* Dataset Columns Overview */}
      <section className="glass-card" style={{ marginBottom: '3rem', padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <Database size={22} color="#00F2FE" />
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Dataset Column Schema (8 Core Features)</h2>
        </div>

        <div className="grid-2">
          {columnsInfo.map((col, idx) => (
            <div key={idx} style={styles.colCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span className="font-mono" style={{ color: '#00F2FE', fontWeight: '600', fontSize: '1rem' }}>{col.name}</span>
                <span className="badge badge-cyan" style={{ fontSize: '0.75rem' }}>{col.unit}</span>
              </div>
              <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: '1.4' }}>{col.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Model Selection Methodology */}
      <section className="glass-card" style={{ marginBottom: '3rem', padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <Cpu size={22} color="#8B5CF6" />
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Model Selection & Benchmark Rationale</h2>
        </div>

        <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
          Subsurface depth formations exhibit complex non-linear spatial dependencies and localized lithology shifts. Traditional linear regression fails to capture these boundaries (resulting in a high RMSE of <strong>135.98 ft</strong>). Tree-based ensemble learning algorithms—specifically <strong>XGBoost</strong> and <strong>Random Forest</strong>—drastically reduce estimation error down to <strong>31.18 ft</strong> and <strong>11.13 ft</strong> respectively, achieving an R² accuracy above <strong>0.997</strong>.
        </p>

        <div className="grid-3">
          <div style={styles.modelBox}>
            <span style={{ color: '#00F2FE', fontWeight: 700, fontSize: '1.1rem' }}>XGBoost (Chosen)</span>
            <div style={{ margin: '0.5rem 0', fontSize: '0.85rem', color: '#94A3B8' }}>RMSE: 31.18 ft | R²: 0.9976</div>
            <p style={{ fontSize: '0.82rem', color: '#64748B' }}>Fast inference time, robust against feature variance, ideal for REST API deployment.</p>
          </div>

          <div style={styles.modelBox}>
            <span style={{ color: '#10B981', fontWeight: 700, fontSize: '1.1rem' }}>Random Forest</span>
            <div style={{ margin: '0.5rem 0', fontSize: '0.85rem', color: '#94A3B8' }}>RMSE: 11.13 ft | R²: 0.9997</div>
            <p style={{ fontSize: '0.82rem', color: '#64748B' }}>High accuracy through multi-tree bagging, excellent benchmark for comparison.</p>
          </div>

          <div style={styles.modelBox}>
            <span style={{ color: '#F43F5E', fontWeight: 700, fontSize: '1.1rem' }}>Linear Regression</span>
            <div style={{ margin: '0.5rem 0', fontSize: '0.85rem', color: '#94A3B8' }}>RMSE: 135.98 ft | R²: 0.9548</div>
            <p style={{ fontSize: '0.82rem', color: '#64748B' }}>Underfits sharp formation TVT transitions due to linear assumption limits.</p>
          </div>
        </div>
      </section>

      {/* 11-Phase Roadmap Accordion */}
      <section className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <GitBranch size={22} color="#10B981" />
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>11-Phase Project Roadmap</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {phases.map((phase, idx) => (
            <div key={idx} style={styles.accordionItem}>
              <button onClick={() => togglePhase(idx)} style={styles.accordionHeader}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="badge badge-emerald">{phase.num}</span>
                  <span style={{ color: '#F8FAFC', fontWeight: 600, fontSize: '0.95rem' }}>{phase.title}</span>
                </div>
                {activePhase === idx ? <ChevronUp size={18} color="#94A3B8" /> : <ChevronDown size={18} color="#94A3B8" />}
              </button>
              {activePhase === idx && (
                <div style={styles.accordionContent}>
                  <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: '1.5' }}>{phase.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    paddingBottom: '2rem',
  },
  colCard: {
    background: 'rgba(15, 23, 42, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    padding: '1rem',
  },
  modelBox: {
    background: 'rgba(15, 23, 42, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    padding: '1.25rem',
  },
  accordionItem: {
    background: 'rgba(15, 23, 42, 0.5)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  accordionHeader: {
    width: '100%',
    padding: '1rem 1.25rem',
    background: 'transparent',
    border: 'none',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    textAlign: 'left',
  },
  accordionContent: {
    padding: '0 1.25rem 1rem 1.25rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '0.75rem',
  }
};
