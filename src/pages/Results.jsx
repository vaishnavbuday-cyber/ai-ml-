import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  Cell, Legend,
} from 'recharts';
import { Trophy, Download, ArrowLeft, BarChart3, Timer, Brain } from 'lucide-react';

const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#ec4899', '#f43f5e', '#f59e0b', '#10b981'];

function Results({ experimentData }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  if (!experimentData) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <div className="empty-state-title">No Results Yet</div>
          <div className="empty-state-desc">
            Upload a dataset and train models to see your results here.
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/upload')} style={{ marginTop: '16px' }}>
            <ArrowLeft size={16} /> Go to Upload
          </button>
        </div>
      </div>
    );
  }

  const { problem_type, results, best_model, feature_importance, confusion_matrix, class_names, training_time_total, total_models, correlation_matrix } = experimentData;
  const isClassification = problem_type === 'classification';
  const primaryMetric = isClassification ? 'accuracy' : 'r2_score';
  const primaryLabel = isClassification ? 'Accuracy' : 'R² Score';

  // Prepare chart data
  const barData = results.map((r) => ({
    name: r.model_name,
    [primaryLabel]: parseFloat(((r[primaryMetric] || 0) * 100).toFixed(2)),
    'Training Time (s)': r.training_time,
  }));

  const radarData = isClassification
    ? results.map((r) => ({
        model: r.model_name,
        Accuracy: (r.accuracy || 0) * 100,
        Precision: (r.precision || 0) * 100,
        Recall: (r.recall || 0) * 100,
        'F1 Score': (r.f1_score || 0) * 100,
      }))
    : null;

  const timeData = results.map((r) => ({
    name: r.model_name,
    'Time (s)': r.training_time,
  })).sort((a, b) => a['Time (s)'] - b['Time (s)']);

  // Feature importance data
  const fiData = feature_importance
    ? Object.entries(feature_importance).slice(0, 15).map(([name, value]) => ({
        name,
        importance: parseFloat((value * 100).toFixed(2)),
      }))
    : null;

  // Download CSV
  const downloadCSV = () => {
    const headers = isClassification
      ? ['Model', 'Accuracy', 'Precision', 'Recall', 'F1 Score', 'Training Time']
      : ['Model', 'MAE', 'MSE', 'RMSE', 'R² Score', 'Training Time'];

    const rows = results.map((r) =>
      isClassification
        ? [r.model_name, r.accuracy, r.precision, r.recall, r.f1_score, r.training_time]
        : [r.model_name, r.mae, r.mse, r.rmse, r.r2_score, r.training_time]
    );

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'model_comparison_results.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Confusion matrix color scale
  const getCmColor = (value, maxVal) => {
    const intensity = maxVal > 0 ? value / maxVal : 0;
    return `rgba(99, 102, 241, ${0.1 + intensity * 0.7})`;
  };

  const cmMax = confusion_matrix ? Math.max(...confusion_matrix.flat()) : 0;

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 className="page-title">Training Results</h1>
          <p className="page-subtitle">
            {total_models} models trained • {problem_type} • {training_time_total}s total
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary btn-sm" onClick={downloadCSV} id="download-csv">
            <Download size={14} /> Download CSV
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/upload')}>
            <ArrowLeft size={14} /> New Experiment
          </button>
        </div>
      </div>

      {/* Best Model */}
      <div className="best-model-card animate-fade-in" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          <div className="best-model-trophy">🏆</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '4px' }}>
              Best Model
            </div>
            <div className="best-model-name">{best_model.model_name}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="best-model-score">
              {((best_model[primaryMetric] || 0) * 100).toFixed(2)}%
            </div>
            <div className="best-model-metric">{primaryLabel}</div>
          </div>
        </div>
        {/* Metrics row */}
        <div style={{ display: 'flex', gap: '24px', marginTop: '20px', flexWrap: 'wrap' }}>
          {isClassification ? (
            <>
              <MetricPill label="Accuracy" value={best_model.accuracy} />
              <MetricPill label="Precision" value={best_model.precision} />
              <MetricPill label="Recall" value={best_model.recall} />
              <MetricPill label="F1 Score" value={best_model.f1_score} />
            </>
          ) : (
            <>
              <MetricPill label="MAE" value={best_model.mae} raw />
              <MetricPill label="RMSE" value={best_model.rmse} raw />
              <MetricPill label="R²" value={best_model.r2_score} />
            </>
          )}
          <MetricPill label="Time" value={best_model.training_time} suffix="s" raw />
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
        <button className={`tab-btn ${activeTab === 'charts' ? 'active' : ''}`} onClick={() => setActiveTab('charts')}>Charts</button>
        <button className={`tab-btn ${activeTab === 'advanced' ? 'active' : ''}`} onClick={() => setActiveTab('advanced')}>Advanced</button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="animate-fade-in">
          <div className="card">
            <div className="card-header">
              <div className="card-title">Model Comparison Table</div>
              <span className="badge badge-purple">{problem_type}</span>
            </div>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Model</th>
                    {isClassification ? (
                      <><th>Accuracy</th><th>Precision</th><th>Recall</th><th>F1 Score</th></>
                    ) : (
                      <><th>MAE</th><th>MSE</th><th>RMSE</th><th>R² Score</th></>
                    )}
                    <th>Time (s)</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r) => (
                    <tr key={r.model_name} className={r.model_name === best_model.model_name ? 'best-row' : ''}>
                      <td style={{ fontWeight: 600 }}>
                        {r.model_name === best_model.model_name && '🏆 '}{r.model_name}
                      </td>
                      {isClassification ? (
                        <>
                          <td>{(r.accuracy * 100).toFixed(2)}%</td>
                          <td>{(r.precision * 100).toFixed(2)}%</td>
                          <td>{(r.recall * 100).toFixed(2)}%</td>
                          <td>{(r.f1_score * 100).toFixed(2)}%</td>
                        </>
                      ) : (
                        <>
                          <td>{r.mae?.toFixed(4)}</td>
                          <td>{r.mse?.toFixed(4)}</td>
                          <td>{r.rmse?.toFixed(4)}</td>
                          <td>{(r.r2_score * 100).toFixed(2)}%</td>
                        </>
                      )}
                      <td>{r.training_time}s</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Charts Tab */}
      {activeTab === 'charts' && (
        <div className="charts-grid animate-fade-in">
          {/* Performance Bar Chart */}
          <div className="chart-card">
            <div className="chart-title">
              <BarChart3 size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
              Model Performance ({primaryLabel})
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={barData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
                <XAxis type="number" domain={[0, 100]} stroke="#64748b" fontSize={12} />
                <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={12} width={130} />
                <Tooltip
                  contentStyle={{ background: '#1a1f35', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '8px', color: '#f1f5f9' }}
                />
                <Bar dataKey={primaryLabel} radius={[0, 6, 6, 0]}>
                  {barData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Training Time Chart */}
          <div className="chart-card">
            <div className="chart-title">
              <Timer size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
              Training Time Comparison
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={timeData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={12} width={130} />
                <Tooltip
                  contentStyle={{ background: '#1a1f35', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '8px', color: '#f1f5f9' }}
                />
                <Bar dataKey="Time (s)" fill="#f59e0b" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar Chart (Classification only) */}
          {isClassification && radarData && (
            <div className="chart-card" style={{ gridColumn: 'span 2' }}>
              <div className="chart-title">
                <Brain size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
                Multi-Metric Radar (Top 4 Models)
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={[
                  { metric: 'Accuracy', ...Object.fromEntries(radarData.slice(0, 4).map((r) => [r.model, r.Accuracy])) },
                  { metric: 'Precision', ...Object.fromEntries(radarData.slice(0, 4).map((r) => [r.model, r.Precision])) },
                  { metric: 'Recall', ...Object.fromEntries(radarData.slice(0, 4).map((r) => [r.model, r.Recall])) },
                  { metric: 'F1 Score', ...Object.fromEntries(radarData.slice(0, 4).map((r) => [r.model, r['F1 Score']])) },
                ]}>
                  <PolarGrid stroke="rgba(99,102,241,0.15)" />
                  <PolarAngleAxis dataKey="metric" stroke="#94a3b8" fontSize={12} />
                  <PolarRadiusAxis domain={[0, 100]} stroke="#64748b" fontSize={10} />
                  {radarData.slice(0, 4).map((r, i) => (
                    <Radar key={r.model} name={r.model} dataKey={r.model}
                      stroke={COLORS[i]} fill={COLORS[i]} fillOpacity={0.15} strokeWidth={2} />
                  ))}
                  <Legend wrapperStyle={{ color: '#94a3b8', fontSize: '12px' }} />
                  <Tooltip contentStyle={{ background: '#1a1f35', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '8px', color: '#f1f5f9' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}

      {/* Advanced Tab */}
      {activeTab === 'advanced' && (
        <div className="charts-grid animate-fade-in">
          {/* Feature Importance */}
          {fiData && (
            <div className="chart-card">
              <div className="chart-title">Feature Importance (Best Model)</div>
              <ResponsiveContainer width="100%" height={Math.max(300, fiData.length * 32)}>
                <BarChart data={fiData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
                  <XAxis type="number" stroke="#64748b" fontSize={12} />
                  <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={11} width={120} />
                  <Tooltip contentStyle={{ background: '#1a1f35', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '8px', color: '#f1f5f9' }} />
                  <Bar dataKey="importance" fill="#10b981" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Confusion Matrix */}
          {confusion_matrix && (
            <div className="chart-card">
              <div className="chart-title">Confusion Matrix (Best Model)</div>
              <div style={{ display: 'flex', justifyContent: 'center', padding: '16px' }}>
                <div>
                  {/* Column labels */}
                  <div style={{ display: 'flex', marginLeft: '60px', marginBottom: '4px' }}>
                    {(class_names || confusion_matrix[0].map((_, i) => String(i))).map((label) => (
                      <div key={label} style={{ width: '56px', textAlign: 'center', fontSize: '11px', color: '#94a3b8' }}>
                        {label.length > 6 ? label.slice(0, 6) + '…' : label}
                      </div>
                    ))}
                  </div>
                  {confusion_matrix.map((row, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                      <div style={{ width: '56px', textAlign: 'right', paddingRight: '8px', fontSize: '11px', color: '#94a3b8' }}>
                        {(class_names || confusion_matrix.map((_, j) => String(j)))[i]}
                      </div>
                      {row.map((val, j) => (
                        <div
                          key={j}
                          className="cm-cell"
                          style={{
                            background: getCmColor(val, cmMax),
                            color: val / cmMax > 0.5 ? '#fff' : '#94a3b8',
                            margin: '1px',
                          }}
                        >
                          {val}
                        </div>
                      ))}
                    </div>
                  ))}
                  <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '12px', color: '#64748b' }}>
                    Predicted →
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Correlation Heatmap Summary */}
          {correlation_matrix && (
            <div className="chart-card" style={{ gridColumn: 'span 2' }}>
              <div className="chart-title">Top Feature Correlations</div>
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr><th>Feature 1</th><th>Feature 2</th><th>Correlation</th></tr>
                  </thead>
                  <tbody>
                    {getTopCorrelations(correlation_matrix).map(([f1, f2, corr], i) => (
                      <tr key={i}>
                        <td>{f1}</td>
                        <td>{f2}</td>
                        <td>
                          <span className={`badge ${Math.abs(corr) > 0.7 ? 'badge-red' : Math.abs(corr) > 0.4 ? 'badge-amber' : 'badge-green'}`}>
                            {corr.toFixed(3)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!fiData && !confusion_matrix && !correlation_matrix && (
            <div className="empty-state" style={{ gridColumn: 'span 2' }}>
              <div className="empty-state-icon">📈</div>
              <div className="empty-state-title">No Advanced Analytics</div>
              <div className="empty-state-desc">Feature importance and confusion matrix are available for tree-based and classification models.</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Helper Components ─────────────────────────────────────────

function MetricPill({ label, value, raw = false, suffix = '' }) {
  const display = value == null
    ? '—'
    : raw
      ? `${parseFloat(value).toFixed(4)}${suffix}`
      : `${(value * 100).toFixed(2)}%`;

  return (
    <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '8px 14px' }}>
      <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em' }}>
        {label}
      </div>
      <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>{display}</div>
    </div>
  );
}

function getTopCorrelations(corrMatrix) {
  const pairs = [];
  const keys = Object.keys(corrMatrix);
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      const corr = corrMatrix[keys[i]]?.[keys[j]];
      if (corr != null && !isNaN(corr)) {
        pairs.push([keys[i], keys[j], corr]);
      }
    }
  }
  return pairs.sort((a, b) => Math.abs(b[2]) - Math.abs(a[2])).slice(0, 15);
}

export default Results;
