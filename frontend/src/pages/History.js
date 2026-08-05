import React, { useState, useEffect } from 'react';
import { History as HistoryIcon, Download, Trash2, Search, Sliders, CheckCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function History() {
  const [records, setRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    try {
      const data = JSON.parse(localStorage.getItem('rogii_tvt_history') || '[]');
      setRecords(data);
    } catch (e) {
      console.error("Failed to parse history", e);
    }
  };

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear all prediction history?")) {
      localStorage.removeItem('rogii_tvt_history');
      setRecords([]);
    }
  };

  const exportCSV = () => {
    if (records.length === 0) return;
    const headers = ['Timestamp', 'MD (ft)', 'X (ft)', 'Y (ft)', 'Z (ft)', 'GR (API)', 'Typewell TVT (ft)', 'MD norm', 'GR rolling', 'Predicted TVT (ft)', 'Mode'];
    const rows = records.map(r => [
      `"${r.timestamp}"`,
      r.inputs.MD,
      r.inputs.X,
      r.inputs.Y,
      r.inputs.Z,
      r.inputs.GR,
      r.inputs.typewell_TVT_match,
      r.inputs.MD_norm,
      r.inputs.GR_rolling_mean,
      r.predicted_tvt,
      r.isSimulated ? 'Simulated' : 'FastAPI'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `rogii_tvt_predictions_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredRecords = records.filter(r => 
    r.timestamp.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.predicted_tvt.toString().includes(searchTerm) ||
    r.inputs.MD.toString().includes(searchTerm)
  );

  return (
    <div style={styles.page}>
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div className="badge badge-purple" style={{ marginBottom: '0.75rem' }}>
            <HistoryIcon size={14} /> Session History Log
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            Prediction <span className="gradient-text-purple">History</span>
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '1rem' }}>
            Review past TVT predictions executed during your session, download CSV reports, or export parameters.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={exportCSV} disabled={records.length === 0} className="btn-secondary">
            <Download size={16} /> Export CSV
          </button>
          <button onClick={clearHistory} disabled={records.length === 0} className="btn-secondary" style={{ borderColor: 'rgba(244, 63, 94, 0.3)', color: '#F43F5E' }}>
            <Trash2 size={16} /> Clear All
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <div className="glass-card" style={{ padding: '1rem 1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Search size={18} color="#64748B" />
        <input 
          type="text" 
          placeholder="Filter predictions by depth, timestamp, or result..."
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ background: 'transparent', border: 'none', color: '#F8FAFC', outline: 'none', width: '100%', fontSize: '0.95rem' }}
        />
      </div>

      {/* Records Table */}
      {filteredRecords.length === 0 ? (
        <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center', color: '#64748B' }}>
          <HistoryIcon size={48} color="#334155" style={{ marginBottom: '1rem' }} />
          <h3 style={{ color: '#94A3B8', marginBottom: '0.5rem' }}>No Saved Predictions Found</h3>
          <p style={{ fontSize: '0.88rem', marginBottom: '1.5rem' }}>Run predictions on the Prediction page to build your session history log.</p>
          <button onClick={() => navigate('/prediction')} className="btn-primary">
            <Sliders size={16} /> Go to Prediction Form
          </button>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.thRow}>
                  <th style={styles.th}>Timestamp</th>
                  <th style={styles.th}>MD (ft)</th>
                  <th style={styles.th}>TVD Z (ft)</th>
                  <th style={styles.th}>Gamma Ray</th>
                  <th style={styles.th}>Typewell TVT</th>
                  <th style={styles.th}>Predicted TVT</th>
                  <th style={styles.th}>Engine</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((rec) => (
                  <tr key={rec.id} style={styles.tr}>
                    <td style={styles.td} className="font-mono">{rec.timestamp}</td>
                    <td style={styles.td}>{rec.inputs.MD}</td>
                    <td style={styles.td}>{rec.inputs.Z}</td>
                    <td style={styles.td}>{rec.inputs.GR} API</td>
                    <td style={styles.td}>{rec.inputs.typewell_TVT_match} ft</td>
                    <td style={{ ...styles.td, color: '#00F2FE', fontWeight: '700' }} className="font-mono">
                      {rec.predicted_tvt.toFixed(2)} ft
                    </td>
                    <td style={styles.td}>
                      {rec.isSimulated ? (
                        <span className="badge badge-purple" style={{ fontSize: '0.72rem' }}>
                          <AlertCircle size={10} /> Simulated
                        </span>
                      ) : (
                        <span className="badge badge-emerald" style={{ fontSize: '0.72rem' }}>
                          <CheckCircle size={10} /> FastAPI
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    paddingBottom: '2rem',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: '0.9rem',
  },
  thRow: {
    background: 'rgba(15, 23, 42, 0.8)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
  },
  th: {
    padding: '1rem 1.25rem',
    color: '#94A3B8',
    fontWeight: '600',
    fontSize: '0.82rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  tr: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
    transition: 'background 0.2s ease',
  },
  td: {
    padding: '1rem 1.25rem',
    color: '#F8FAFC',
  }
};
