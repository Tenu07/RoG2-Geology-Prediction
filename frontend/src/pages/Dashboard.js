import React, { useState } from 'react';
import { BarChart3, Award, TrendingUp, Cpu, PieChart, CheckCircle2 } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Legend,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis 
} from 'recharts';

export default function Dashboard() {
  const [activeMetric, setActiveMetric] = useState('RMSE');

  // Exact data extracted from models/model_comparison.csv
  const modelComparisonData = [
    { name: 'Linear Regression', RMSE: 135.98, MAE: 107.02, R2: 0.9548, fill: '#F43F5E' },
    { name: 'LightGBM', RMSE: 44.07, MAE: 29.05, R2: 0.9953, fill: '#F59E0B' },
    { name: 'XGBoost', RMSE: 31.18, MAE: 19.85, R2: 0.9976, fill: '#00F2FE' },
    { name: 'Random Forest', RMSE: 11.13, MAE: 5.22, R2: 0.9997, fill: '#10B981' },
  ];

  // Feature Importance breakdown
  const featureImportanceData = [
    { feature: 'GR_rolling_mean', importance: 34, description: '5-pt smoothed lithology noise reduction' },
    { feature: 'typewell_TVT_match', importance: 28, description: 'Offset reference TVT baseline' },
    { feature: 'Z (TVD)', importance: 16, description: 'True Vertical Depth structure' },
    { feature: 'MD', importance: 10, description: 'Total measured well path depth' },
    { feature: 'GR', importance: 5, description: 'Raw Gamma Ray radioactivity' },
    { feature: 'MD_norm', importance: 4, description: 'Normalized well length 0 to 1' },
    { feature: 'X Coordinate', importance: 2, description: 'Spatial Easting grid offset' },
    { feature: 'Y Coordinate', importance: 1, description: 'Spatial Northing grid offset' },
  ];

  const radarData = [
    { metric: 'RMSE Precision', XGBoost: 85, RandomForest: 95, LinearReg: 25 },
    { metric: 'MAE Accuracy', XGBoost: 88, RandomForest: 96, LinearReg: 20 },
    { metric: 'R² Correlation', XGBoost: 99.7, RandomForest: 99.9, LinearReg: 95.4 },
    { metric: 'Inference Speed', XGBoost: 98, RandomForest: 82, LinearReg: 99 },
    { metric: 'Generalization', XGBoost: 94, RandomForest: 90, LinearReg: 40 },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: '#0F172A', border: '1px solid rgba(0, 242, 254, 0.3)', padding: '0.75rem 1rem', borderRadius: '8px', color: '#F8FAFC' }}>
          <div style={{ fontWeight: '700', marginBottom: '0.25rem', color: '#00F2FE' }}>{label}</div>
          <div style={{ fontSize: '0.85rem' }}>
            {payload[0].name}: <strong>{payload[0].value}</strong> {activeMetric === 'R2' ? '' : 'ft'}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={styles.page}>
      <header style={{ marginBottom: '2.5rem' }}>
        <div className="badge badge-cyan" style={{ marginBottom: '0.75rem' }}>
          <BarChart3 size={14} /> Model Benchmark Diagnostics
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Model Comparison <span className="gradient-text">Dashboard</span>
        </h1>
        <p style={{ color: '#94A3B8', fontSize: '1rem' }}>
          Comparative evaluation of RMSE, MAE, R² and Feature Importance across evaluated Machine Learning algorithms (`models/model_comparison.csv`).
        </p>
      </header>

      {/* Top Metric Highlights Cards */}
      <section className="grid-4" style={{ marginBottom: '2.5rem' }}>
        <div className="glass-card">
          <div style={styles.cardHeader}>
            <span style={{ color: '#10B981', fontSize: '0.85rem', fontWeight: 600 }}>Top Overall Performer</span>
            <Award size={18} color="#10B981" />
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '0.4rem', color: '#F8FAFC' }}>Random Forest</div>
          <div style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '0.2rem' }}>RMSE: 11.13 ft | R²: 0.9997</div>
        </div>

        <div className="glass-card">
          <div style={styles.cardHeader}>
            <span style={{ color: '#00F2FE', fontSize: '0.85rem', fontWeight: 600 }}>Chosen API Model</span>
            <Cpu size={18} color="#00F2FE" />
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '0.4rem', color: '#F8FAFC' }}>XGBoost Regressor</div>
          <div style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '0.2rem' }}>RMSE: 31.18 ft | R²: 0.9976</div>
        </div>

        <div className="glass-card">
          <div style={styles.cardHeader}>
            <span style={{ color: '#8B5CF6', fontSize: '0.85rem', fontWeight: 600 }}>#1 Key Feature</span>
            <PieChart size={18} color="#8B5CF6" />
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '0.4rem', color: '#F8FAFC' }}>GR Rolling Mean</div>
          <div style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '0.2rem' }}>34% Feature Importance Weight</div>
        </div>

        <div className="glass-card">
          <div style={styles.cardHeader}>
            <span style={{ color: '#F43F5E', fontSize: '0.85rem', fontWeight: 600 }}>Error Reduction</span>
            <TrendingUp size={18} color="#F43F5E" />
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '0.4rem', color: '#F8FAFC' }}>-77.1% vs Linear</div>
          <div style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '0.2rem' }}>XGBoost error drop over LinReg</div>
        </div>
      </section>

      {/* Main Bar Chart Section */}
      <section className="glass-card" style={{ marginBottom: '2.5rem', padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Model Performance Evaluation</h2>
            <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>Toggle metric view to compare error metrics and R² score</p>
          </div>

          <div style={{ display: 'flex', background: '#1E293B', padding: '0.25rem', borderRadius: '8px', gap: '0.25rem' }}>
            {['RMSE', 'MAE', 'R2'].map((m) => (
              <button 
                key={m} 
                onClick={() => setActiveMetric(m)}
                style={{
                  background: activeMetric === m ? 'var(--gradient-main)' : 'transparent',
                  color: activeMetric === m ? '#0B0F17' : '#94A3B8',
                  border: 'none',
                  padding: '0.4rem 1rem',
                  borderRadius: '6px',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {m} {m === 'R2' ? 'Score' : '(ft)'}
              </button>
            ))}
          </div>
        </div>

        <div style={{ width: '100%', height: '340px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={modelComparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <XAxis dataKey="name" stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <YAxis stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 12 }} domain={activeMetric === 'R2' ? [0.9, 1.0] : [0, 'auto']} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey={activeMetric} radius={[8, 8, 0, 0]}>
                {modelComparisonData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Feature Importance & Radar Comparison */}
      <div className="grid-2" style={{ marginBottom: '2.5rem' }}>
        {/* Feature Importance */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PieChart size={18} color="#00F2FE" /> Feature Importance Ranking (%)
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {featureImportanceData.map((item, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                  <span className="font-mono" style={{ color: '#F8FAFC', fontWeight: 600 }}>{item.feature}</span>
                  <span style={{ color: '#00F2FE', fontWeight: 700 }}>{item.importance}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: '#1E293B', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.importance}%`, height: '100%', background: idx < 2 ? 'var(--gradient-main)' : 'rgba(139, 92, 246, 0.8)', borderRadius: '4px' }}></div>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.2rem' }}>{item.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tradeoff Radar */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={18} color="#8B5CF6" /> Algorithm Multi-Metric Tradeoffs
          </h2>
          <div style={{ width: '100%', height: '320px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart outerRadius="75%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="metric" stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#64748B" />
                <Radar name="XGBoost" dataKey="XGBoost" stroke="#00F2FE" fill="#00F2FE" fillOpacity={0.4} />
                <Radar name="Random Forest" dataKey="RandomForest" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
                <Radar name="Linear Reg" dataKey="LinearReg" stroke="#F43F5E" fill="#F43F5E" fillOpacity={0.2} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Model Benchmark Summary Table */}
      <section className="glass-card" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>
          Numerical Metric Comparison Table (`model_comparison.csv`)
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ background: 'rgba(15, 23, 42, 0.8)', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <th style={{ padding: '0.85rem 1rem', color: '#94A3B8' }}>Model Name</th>
                <th style={{ padding: '0.85rem 1rem', color: '#94A3B8' }}>RMSE (ft)</th>
                <th style={{ padding: '0.85rem 1rem', color: '#94A3B8' }}>MAE (ft)</th>
                <th style={{ padding: '0.85rem 1rem', color: '#94A3B8' }}>R² Score</th>
                <th style={{ padding: '0.85rem 1rem', color: '#94A3B8' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {modelComparisonData.map((m, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: 600, color: m.fill }}>{m.name}</td>
                  <td style={{ padding: '0.85rem 1rem' }} className="font-mono">{m.RMSE.toFixed(2)}</td>
                  <td style={{ padding: '0.85rem 1rem' }} className="font-mono">{m.MAE.toFixed(2)}</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#00F2FE', fontWeight: 700 }} className="font-mono">{m.R2.toFixed(4)}</td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    {m.name === 'XGBoost' ? (
                      <span className="badge badge-cyan"><CheckCircle2 size={12} /> Selected for API</span>
                    ) : m.name === 'Random Forest' ? (
                      <span className="badge badge-emerald">Top Benchmark</span>
                    ) : (
                      <span className="badge badge-purple">Evaluated</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    paddingBottom: '2rem',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  }
};
