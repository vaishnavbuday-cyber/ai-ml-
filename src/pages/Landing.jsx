import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Upload, BarChart3, Brain, Shield, Clock, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <Upload size={24} />,
    color: 'rgba(99, 102, 241, 0.15)',
    iconColor: '#6366f1',
    title: 'Upload Any CSV',
    desc: 'Drag & drop your dataset. We automatically detect columns, types, and missing values.',
  },
  {
    icon: <Brain size={24} />,
    color: 'rgba(139, 92, 246, 0.15)',
    iconColor: '#8b5cf6',
    title: 'Auto-Train Models',
    desc: 'Train 7+ ML models simultaneously with automatic problem type detection.',
  },
  {
    icon: <BarChart3 size={24} />,
    color: 'rgba(16, 185, 129, 0.15)',
    iconColor: '#10b981',
    title: 'Compare & Analyze',
    desc: 'View metrics, charts, confusion matrices, and feature importance at a glance.',
  },
  {
    icon: <Shield size={24} />,
    color: 'rgba(59, 130, 246, 0.15)',
    iconColor: '#3b82f6',
    title: 'Secure Auth',
    desc: 'JWT-based signup and login to save your experiments and track history.',
  },
  {
    icon: <Clock size={24} />,
    color: 'rgba(245, 158, 11, 0.15)',
    iconColor: '#f59e0b',
    title: 'Experiment History',
    desc: 'Review past experiments, compare results, and re-open previous analyses.',
  },
  {
    icon: <Zap size={24} />,
    color: 'rgba(236, 72, 153, 0.15)',
    iconColor: '#ec4899',
    title: 'Hyperparameter Tuning',
    desc: 'Optional RandomizedSearchCV to squeeze out the best performance from your models.',
  },
];

function Landing({ user }) {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-hero">
        <div className="hero-badge animate-fade-in">
          <Zap size={14} />
          AutoML Benchmarking Platform
        </div>

        <h1 className="hero-title animate-fade-in delay-1">
          Train & Compare ML Models <span>Automatically</span>
        </h1>

        <p className="hero-desc animate-fade-in delay-2">
          Upload your dataset, select a target, and let AutoML train, evaluate, and
          recommend the best machine learning model — all from a beautiful dashboard.
        </p>

        <div className="hero-actions animate-fade-in delay-3">
          {user ? (
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/dashboard')}>
              Go to Dashboard <ArrowRight size={18} />
            </button>
          ) : (
            <>
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/signup')}>
                Get Started Free <ArrowRight size={18} />
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => navigate('/login')}>
                Sign In
              </button>
            </>
          )}
          <button className="btn btn-secondary btn-lg" onClick={() => navigate('/upload')}>
            Try Without Account
          </button>
        </div>

        <div className="features-grid animate-fade-in delay-4">
          {features.map((feat, i) => (
            <div className="feature-card" key={i}>
              <div
                className="feature-icon"
                style={{ background: feat.color, color: feat.iconColor }}
              >
                {feat.icon}
              </div>
              <div className="feature-title">{feat.title}</div>
              <div className="feature-desc">{feat.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Landing;
