import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getExperiments, getExperimentDetail } from '../services/api';
import { Clock, ChevronRight, BarChart3, Database, X } from 'lucide-react';

function History({ user }) {
  const navigate = useNavigate();
  const [experiments, setExperiments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedExp, setSelectedExp] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    loadExperiments();
  }, []);

  const loadExperiments = async () => {
    setLoading(true);
    try {
      const res = await getExperiments();
      setExperiments(res.data);
    } catch {
      // Silently handle — user might not be logged in
    } finally {
      setLoading(false);
    }
  };

  const viewDetail = async (id) => {
    setDetailLoading(true);
    try {
      const res = await getExperimentDetail(id);
      setSelectedExp(res.data);
    } catch {
      // Handle error
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Experiment History</h1>
        <p className="page-subtitle">
          {user
            ? `Showing experiments for ${user.username}`
            : 'Sign in to track your experiment history across sessions'}
        </p>
      </div>

      {/* Detail Modal */}
      {selectedExp && (
        <div className="card animate-fade-in" style={{ marginBottom: '24px', position: 'relative' }}>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setSelectedExp(null)}
            style={{ position: 'absolute', top: '16px', right: '16px' }}
          >
            <X size={16} />
          </button>

          <div style={{ marginBottom: '20px' }}>
            <div className="card-title" style={{ fontSize: '20px', marginBottom: '8px' }}>
              Experiment #{selectedExp.id}
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <span className="badge badge-purple">{selectedExp.problem_type}</span>
              <span className="badge badge-blue">Target: {selectedExp.target_column}</span>
              {selectedExp.dataset?.filename && (
                <span className="badge badge-green">
                  <Database size={12} style={{ marginRight: '4px' }} />
                  {selectedExp.dataset.filename}
                </span>
              )}
            </div>
          </div>

          {/* Best Model Highlight */}
          <div className="best-model-card" style={{ marginBottom: '20px', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '32px' }}>🏆</span>
              <div>
                <div className="best-model-name" style={{ fontSize: '20px' }}>{selectedExp.best_model_name}</div>
                <div className="best-model-metric">
                  Score: {selectedExp.best_model_score ? (selectedExp.best_model_score * 100).toFixed(2) + '%' : '—'}
                  {' • '}{selectedExp.total_models_trained} models • {selectedExp.training_time_seconds}s
                </div>
              </div>
            </div>
          </div>

          {/* Model Results Table */}
          {selectedExp.model_results && selectedExp.model_results.length > 0 && (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Model</th>
                    {selectedExp.problem_type === 'classification' ? (
                      <><th>Accuracy</th><th>Precision</th><th>Recall</th><th>F1</th></>
                    ) : (
                      <><th>MAE</th><th>MSE</th><th>RMSE</th><th>R²</th></>
                    )}
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedExp.model_results.map((mr) => (
                    <tr key={mr.model_name} className={mr.is_best ? 'best-row' : ''}>
                      <td style={{ fontWeight: 600 }}>
                        {mr.is_best && '🏆 '}{mr.model_name}
                      </td>
                      {selectedExp.problem_type === 'classification' ? (
                        <>
                          <td>{mr.accuracy != null ? (mr.accuracy * 100).toFixed(2) + '%' : '—'}</td>
                          <td>{mr.precision != null ? (mr.precision * 100).toFixed(2) + '%' : '—'}</td>
                          <td>{mr.recall != null ? (mr.recall * 100).toFixed(2) + '%' : '—'}</td>
                          <td>{mr.f1_score != null ? (mr.f1_score * 100).toFixed(2) + '%' : '—'}</td>
                        </>
                      ) : (
                        <>
                          <td>{mr.mae?.toFixed(4) ?? '—'}</td>
                          <td>{mr.mse?.toFixed(4) ?? '—'}</td>
                          <td>{mr.rmse?.toFixed(4) ?? '—'}</td>
                          <td>{mr.r2_score != null ? (mr.r2_score * 100).toFixed(2) + '%' : '—'}</td>
                        </>
                      )}
                      <td>{mr.training_time?.toFixed(4) ?? '—'}s</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Experiments List */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">All Experiments</div>
          <span className="badge badge-purple">{experiments.length} total</span>
        </div>

        {loading ? (
          <div className="loading-overlay" style={{ padding: '48px' }}>
            <div className="spinner"></div>
            <p className="loading-text">Loading experiments...</p>
          </div>
        ) : experiments.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <div className="empty-state-title">No experiments found</div>
            <div className="empty-state-desc">
              {user
                ? 'Run your first experiment to start building history.'
                : 'Sign in to save and track your experiments.'}
            </div>
            <button className="btn btn-primary" onClick={() => navigate('/upload')} style={{ marginTop: '16px' }}>
              Start an Experiment
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {experiments.map((exp) => (
              <div
                key={exp.id}
                className="stat-card"
                onClick={() => viewDetail(exp.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="stat-icon purple">
                  <BarChart3 size={22} />
                </div>
                <div className="stat-info" style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 600, fontSize: '14px' }}>
                      {exp.dataset?.original_name || exp.dataset?.filename || `Experiment #${exp.id}`}
                    </span>
                    <span className="badge badge-blue" style={{ fontSize: '11px' }}>{exp.problem_type}</span>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    Target: <strong>{exp.target_column}</strong> • Best: <strong>{exp.best_model_name || '—'}</strong>
                    {exp.best_model_score && (
                      <> • Score: <span style={{ color: '#10b981', fontWeight: 600 }}>
                        {(exp.best_model_score * 100).toFixed(1)}%
                      </span></>
                    )}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    <Clock size={12} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '4px' }} />
                    {new Date(exp.created_at).toLocaleString()}
                  </div>
                </div>
                <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default History;
