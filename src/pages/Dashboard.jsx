import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Upload, BarChart3, Clock, TrendingUp, Database, Zap, ArrowRight,
} from 'lucide-react';
import { getExperiments } from '../services/api';

function Dashboard({ user, experimentData, datasetSummary }) {
  const navigate = useNavigate();
  const [recentExperiments, setRecentExperiments] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    getExperiments()
      .then((res) => setRecentExperiments(res.data.slice(0, 5)))
      .catch(() => {})
      .finally(() => setLoadingHistory(false));
  }, []);

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">
          {user ? `Welcome back, ${user.username}` : 'Dashboard'}
        </h1>
        <p className="page-subtitle">
          Your AutoML command center — upload data, train models, track results.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid">
        <div className="stat-card animate-fade-in delay-1" onClick={() => navigate('/upload')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon purple"><Upload size={24} /></div>
          <div className="stat-info">
            <div className="stat-label">Quick Action</div>
            <div className="stat-value" style={{ fontSize: '18px' }}>New Experiment</div>
            <div className="stat-change">Upload CSV & train models</div>
          </div>
        </div>

        <div className="stat-card animate-fade-in delay-2">
          <div className="stat-icon green"><BarChart3 size={24} /></div>
          <div className="stat-info">
            <div className="stat-label">Total Experiments</div>
            <div className="stat-value">{recentExperiments.length || 0}</div>
            <div className="stat-change">Recent runs</div>
          </div>
        </div>

        <div className="stat-card animate-fade-in delay-3">
          <div className="stat-icon amber"><TrendingUp size={24} /></div>
          <div className="stat-info">
            <div className="stat-label">Best Score</div>
            <div className="stat-value">
              {experimentData?.best_model
                ? `${((experimentData.best_model.accuracy || experimentData.best_model.r2_score || 0) * 100).toFixed(1)}%`
                : '—'}
            </div>
            <div className="stat-change">
              {experimentData?.best_model?.model_name || 'No data yet'}
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in delay-4">
          <div className="stat-icon blue"><Database size={24} /></div>
          <div className="stat-info">
            <div className="stat-label">Last Dataset</div>
            <div className="stat-value" style={{ fontSize: '16px' }}>
              {datasetSummary ? `${datasetSummary.rows} rows` : '—'}
            </div>
            <div className="stat-change">
              {datasetSummary ? `${datasetSummary.columns} columns` : 'Upload to begin'}
            </div>
          </div>
        </div>
      </div>

      {/* Current Experiment Summary */}
      {experimentData && (
        <div className="best-model-card animate-fade-in" style={{ marginBottom: '24px' }}>
          <div className="best-model-trophy">🏆</div>
          <div className="best-model-name">{experimentData.best_model.model_name}</div>
          <div className="best-model-score">
            {((experimentData.best_model.accuracy || experimentData.best_model.r2_score || 0) * 100).toFixed(2)}%
          </div>
          <div className="best-model-metric">
            Best {experimentData.problem_type === 'classification' ? 'Accuracy' : 'R² Score'} •{' '}
            {experimentData.total_models} models trained in {experimentData.training_time_total}s
          </div>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/results')}
            style={{ marginTop: '16px' }}
          >
            View Full Results <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* Recent Experiments */}
      <div className="card animate-fade-in delay-5">
        <div className="card-header">
          <div>
            <div className="card-title">Recent Experiments</div>
            <div className="card-description">Your latest ML training runs</div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/history')}>
            View All <ArrowRight size={14} />
          </button>
        </div>

        {loadingHistory ? (
          <div className="loading-overlay" style={{ padding: '32px' }}>
            <div className="spinner"></div>
          </div>
        ) : recentExperiments.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📊</div>
            <div className="empty-state-title">No experiments yet</div>
            <div className="empty-state-desc">
              Upload a CSV dataset and train your first models to see results here.
            </div>
            <button className="btn btn-primary" onClick={() => navigate('/upload')} style={{ marginTop: '16px' }}>
              <Upload size={16} /> Start First Experiment
            </button>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Dataset</th>
                  <th>Target</th>
                  <th>Type</th>
                  <th>Best Model</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {recentExperiments.map((exp) => (
                  <tr key={exp.id}>
                    <td>{new Date(exp.created_at).toLocaleDateString()}</td>
                    <td>{exp.dataset?.original_name || exp.dataset?.filename || '—'}</td>
                    <td><span className="badge badge-purple">{exp.target_column}</span></td>
                    <td><span className="badge badge-blue">{exp.problem_type}</span></td>
                    <td style={{ fontWeight: 600 }}>{exp.best_model_name || '—'}</td>
                    <td>
                      <span className="badge badge-green">
                        {exp.best_model_score ? (exp.best_model_score * 100).toFixed(1) + '%' : '—'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
