import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Activity, BarChart2, ShieldCheck, Zap, Layers, Sparkles, ChevronRight } from 'lucide-react';

export default function Home() {
  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div className="badge badge-cyan" style={{ marginBottom: '1.25rem' }}>
          <Sparkles size={14} /> Next-Gen Subsurface Analytics
        </div>
        <h1 style={styles.heroTitle}>
          Precision <span className="gradient-text">True Vertical Thickness</span> Prediction for Geosteering
        </h1>
        <p style={styles.heroSubtitle}>
          An integrated computational intelligence framework leveraging ensemble learning (XGBoost & Random Forest) to model formation thickness from well log attributes in real time.
        </p>

        <div style={styles.heroCtaGroup}>
          <Link to="/prediction" className="btn-primary" style={{ padding: '0.85rem 1.75rem', fontSize: '1rem' }}>
            Launch TVT Predictor <ArrowRight size={18} />
          </Link>
          <Link to="/dashboard" className="btn-secondary" style={{ padding: '0.85rem 1.75rem', fontSize: '1rem' }}>
            View Model Dashboard <BarChart2 size={18} />
          </Link>
        </div>
      </section>

      {/* Metrics Banner */}
      <section className="grid-4" style={{ marginBottom: '3.5rem' }}>
        <div className="glass-card glass-card-interactive">
          <div style={styles.metricHeader}>
            <span style={{ color: '#00F2FE' }}>R² Accuracy</span>
            <ShieldCheck size={20} color="#00F2FE" />
          </div>
          <div style={styles.metricValue}>0.9976</div>
          <div style={styles.metricSub}>XGBoost Test Performance</div>
        </div>

        <div className="glass-card glass-card-interactive">
          <div style={styles.metricHeader}>
            <span style={{ color: '#10B981' }}>Root Mean Sq. Error</span>
            <Activity size={20} color="#10B981" />
          </div>
          <div style={styles.metricValue}>31.18 <span style={{ fontSize: '1rem', color: '#94A3B8' }}>ft</span></div>
          <div style={styles.metricSub}>Sub-surface precision target</div>
        </div>

        <div className="glass-card glass-card-interactive">
          <div style={styles.metricHeader}>
            <span style={{ color: '#8B5CF6' }}>Evaluated Features</span>
            <Cpu size={20} color="#8B5CF6" />
          </div>
          <div style={styles.metricValue}>8 <span style={{ fontSize: '1rem', color: '#94A3B8' }}>Cols</span></div>
          <div style={styles.metricSub}>MD, X, Y, Z, GR & Rolling features</div>
        </div>

        <div className="glass-card glass-card-interactive">
          <div style={styles.metricHeader}>
            <span style={{ color: '#F59E0B' }}>Models Benchmark</span>
            <Zap size={20} color="#F59E0B" />
          </div>
          <div style={styles.metricValue}>4 <span style={{ fontSize: '1rem', color: '#94A3B8' }}>Algos</span></div>
          <div style={styles.metricSub}>XGBoost, RF, LightGBM, Linear Reg</div>
        </div>
      </section>

      {/* Pipeline Architecture Workflow */}
      <section className="glass-card" style={{ marginBottom: '3.5rem', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            System Architecture & <span className="gradient-text">Data Pipeline</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '0.95rem' }}>
            From raw well log preprocessing in Kaggle to FastAPI inference and React analytics
          </p>
        </div>

        <div style={styles.pipelineGrid}>
          <div style={styles.pipelineStep}>
            <div style={{ ...styles.stepNumber, background: 'rgba(0, 242, 254, 0.1)', color: '#00F2FE' }}>1</div>
            <h3 style={styles.stepTitle}>Kaggle EDA & Engineering</h3>
            <p style={styles.stepDesc}>Data cleaning, rolling statistics, outlier analysis, and feature scaling across 15+ diagnostic charts.</p>
          </div>
          <ChevronRight size={24} color="#334155" className="pipeline-arrow" />

          <div style={styles.pipelineStep}>
            <div style={{ ...styles.stepNumber, background: 'rgba(139, 92, 246, 0.1)', color: '#A78BFA' }}>2</div>
            <h3 style={styles.stepTitle}>Model Tuning (.pkl)</h3>
            <p style={styles.stepDesc}>Hyperparameter optimization via RandomizedSearchCV, selecting high-performing XGBoost weights.</p>
          </div>
          <ChevronRight size={24} color="#334155" className="pipeline-arrow" />

          <div style={styles.pipelineStep}>
            <div style={{ ...styles.stepNumber, background: 'rgba(16, 185, 129, 0.1)', color: '#10B981' }}>3</div>
            <h3 style={styles.stepTitle}>FastAPI REST Backend</h3>
            <p style={styles.stepDesc}>Asynchronous inference endpoint serving pre-loaded model weights with sub-millisecond response latency.</p>
          </div>
          <ChevronRight size={24} color="#334155" className="pipeline-arrow" />

          <div style={styles.pipelineStep}>
            <div style={{ ...styles.stepNumber, background: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B' }}>4</div>
            <h3 style={styles.stepTitle}>React Geosteering Web App</h3>
            <p style={styles.stepDesc}>Interactive TVT prediction interface, session history tracking, and dynamic comparison dashboards.</p>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="grid-3">
        <div className="glass-card">
          <div style={{ ...styles.featureIcon, background: 'rgba(0, 242, 254, 0.1)' }}>
            <Layers size={24} color="#00F2FE" />
          </div>
          <h3 style={styles.featureTitle}>Subsurface Feature Normalization</h3>
          <p style={styles.featureDesc}>
            Normalizes Measured Depth (MD) across individual well runs alongside 5-point rolling Gamma Ray averages to capture local lithology transitions.
          </p>
        </div>

        <div className="glass-card">
          <div style={{ ...styles.featureIcon, background: 'rgba(139, 92, 246, 0.1)' }}>
            <Cpu size={24} color="#8B5CF6" />
          </div>
          <h3 style={styles.featureTitle}>XGBoost Gradient Boosting</h3>
          <p style={styles.featureDesc}>
            Handles non-linear spatial depth non-stationarity while outperforming traditional linear regression models by over 95% in error reduction.
          </p>
        </div>

        <div className="glass-card">
          <div style={{ ...styles.featureIcon, background: 'rgba(16, 185, 129, 0.1)' }}>
            <BarChart2 size={24} color="#10B981" />
          </div>
          <h3 style={styles.featureTitle}>Interactive Analytics Suite</h3>
          <p style={styles.featureDesc}>
            Compare model performance metrics (RMSE, MAE, R²) and feature importances with interactive Recharts graphics.
          </p>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    paddingBottom: '2rem',
  },
  heroSection: {
    textAlign: 'center',
    maxWidth: '840px',
    margin: '1.5rem auto 3.5rem auto',
  },
  heroTitle: {
    fontSize: '3rem',
    fontWeight: '800',
    lineHeight: '1.15',
    letterSpacing: '-0.03em',
    marginBottom: '1.25rem',
  },
  heroSubtitle: {
    fontSize: '1.15rem',
    color: '#94A3B8',
    lineHeight: '1.6',
    marginBottom: '2rem',
  },
  heroCtaGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  metricHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  metricValue: {
    fontSize: '2.1rem',
    fontWeight: '800',
    letterSpacing: '-0.02em',
    marginBottom: '0.2rem',
  },
  metricSub: {
    color: '#64748B',
    fontSize: '0.8rem',
  },
  pipelineGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr auto 1fr auto 1fr',
    alignItems: 'center',
    gap: '1rem',
  },
  pipelineStep: {
    background: 'rgba(15, 23, 42, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '12px',
    padding: '1.25rem',
    textAlign: 'center',
  },
  stepNumber: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    margin: '0 auto 0.75rem auto',
    fontSize: '0.9rem',
  },
  stepTitle: {
    fontSize: '0.95rem',
    fontWeight: '600',
    marginBottom: '0.4rem',
  },
  stepDesc: {
    fontSize: '0.8rem',
    color: '#64748B',
    lineHeight: '1.4',
  },
  featureIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem',
  },
  featureTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  featureDesc: {
    color: '#94A3B8',
    fontSize: '0.9rem',
    lineHeight: '1.5',
  }
};
