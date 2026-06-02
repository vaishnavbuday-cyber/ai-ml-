import React from 'react';
import { Info, Brain, Activity, ShieldCheck, Database, GitMerge, Award, FileSpreadsheet } from 'lucide-react';

function About() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">About the Platform</h1>
        <p className="page-subtitle">
          Discover the purpose, inner workings, and technical architecture of the AutoML Benchmarking Dashboard.
        </p>
      </div>

      {/* Purpose Section */}
      <div className="card animate-fade-in" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div className="stat-icon purple" style={{ width: '48px', height: '48px', borderRadius: '12px' }}>
            <Brain size={26} />
          </div>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <h2 className="card-title" style={{ fontSize: '20px', marginBottom: '8px' }}>Project Mission & Purpose</h2>
            <p className="card-description" style={{ fontSize: '15px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
              The <strong>AutoML Benchmarking Dashboard</strong> is an advanced, full-stack machine learning platform designed to democratize and accelerate model selection and evaluation. By automating the end-to-end pipeline—from raw CSV ingestion to multi-model training and visual analytics—the platform empowers developers, students, and data scientists to identify the best machine learning solutions in seconds.
            </p>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="stats-grid" style={{ marginBottom: '24px' }}>
        <div className="stat-card animate-fade-in delay-1">
          <div className="stat-icon blue"><Database size={20} /></div>
          <div className="stat-info">
            <div className="stat-label">Tabular Generalization</div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px', lineHeight: '1.4' }}>
              Works with any structured CSV, automatically cleaning missing data, encoding categories, and scaling features.
            </p>
          </div>
        </div>

        <div className="stat-card animate-fade-in delay-2">
          <div className="stat-icon green"><Activity size={20} /></div>
          <div className="stat-info">
            <div className="stat-label">Model Leaderboards</div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px', lineHeight: '1.4' }}>
              Trains 7+ diverse ML models simultaneously, computing cross-comparative metrics with interactive comparison charts.
            </p>
          </div>
        </div>

        <div className="stat-card animate-fade-in delay-3">
          <div className="stat-icon amber"><GitMerge size={20} /></div>
          <div className="stat-info">
            <div className="stat-label">Auto-Problem Detection</div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px', lineHeight: '1.4' }}>
              Smart heuristics distinguish classification vs. regression tasks, tailoring preprocessors and scoring metrics automatically.
            </p>
          </div>
        </div>

        <div className="stat-card animate-fade-in delay-4">
          <div className="stat-icon purple"><ShieldCheck size={20} /></div>
          <div className="stat-info">
            <div className="stat-label">SaaS Architecture</div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px', lineHeight: '1.4' }}>
              Secure JWT authentication, persistent database storing metadata, and private user experiment histories.
            </p>
          </div>
        </div>
      </div>

      {/* Case Study Section */}
      <div className="card animate-fade-in delay-2" style={{ marginBottom: '24px' }}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={20} style={{ color: '#ec4899' }} />
            <div className="card-title">Primary Case Study: Kerala Traffic Accident Analysis</div>
          </div>
        </div>
        <p className="card-description" style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          To demonstrate the true analytical power of the platform, the dashboard comes preconfigured and validated using the <strong>Kerala Traffic Accidents 2025 Dataset</strong>. This synthetic, contextually-rich dataset represents localized road conditions, districts, weather, and accident severities across the state of Kerala.
        </p>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Focus Area</th>
                <th>Target Feature</th>
                <th>Underlying Variables Used</th>
                <th>Business Impact</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600 }}>Severity Prediction</td>
                <td><span className="badge badge-red">Severity</span></td>
                <td>Road Type, Weather, Cause, District, Location</td>
                <td>Empowers municipal planning and traffic safety policies.</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Casualty Impact</td>
                <td><span className="badge badge-amber">Injuries / Fatalities</span></td>
                <td>Vehicle Type, Weather, Speeding Causes, Time of Day</td>
                <td>Assists hospital response planning and police patrolling.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ML Pipeline Details */}
      <div className="charts-grid animate-fade-in delay-3">
        <div className="chart-card">
          <div className="chart-title" style={{ color: '#8b5cf6' }}>
            <FileSpreadsheet size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
            Data Preprocessing Pipeline
          </div>
          <div style={{ padding: '8px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px', flexShrink: 0 }}>1</div>
              <div>
                <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>Missing Value Imputation</strong>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>Numeric attributes are filled with their median value; categorical fields use the mode (most common value) or default "Unknown".</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px', flexShrink: 0 }}>2</div>
              <div>
                <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>Categorical Label Encoding</strong>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>All string classification labels and non-numeric columns are converted into ordered integer values via standard scikit-learn encoders.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px', flexShrink: 0 }}>3</div>
              <div>
                <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>Standard Feature Scaling</strong>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>All independent variables are standard-scaled (mean 0, variance 1) to ensure unbiased optimization in distance-based algorithms like KNN and SVM.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-title" style={{ color: '#10b981' }}>
            <Brain size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
            Machine Learning Models
          </div>
          <div style={{ padding: '8px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>Classification Suite</strong>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>Logistic Regression, Decision Trees, Random Forests, Support Vector Machines (SVM), K-Nearest Neighbors (KNN), Naive Bayes, and Gradient Boosting Classifiers.</p>
            </div>
            <hr style={{ border: '0', borderTop: '1px solid rgba(255,255,255,0.05)' }} />
            <div>
              <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>Regression Suite</strong>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>Linear Regression, Decision Tree Regressors, Random Forest Regressors, Support Vector Regressors (SVR), and Gradient Boosting Regressors.</p>
            </div>
            <hr style={{ border: '0', borderTop: '1px solid rgba(255,255,255,0.05)' }} />
            <div>
              <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>Tuning Capabilities</strong>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>Optional randomized hyperparameter tuning (RandomizedSearchCV) over model parameter grids for maximum performance optimization.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
