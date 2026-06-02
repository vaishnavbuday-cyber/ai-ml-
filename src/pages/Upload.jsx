import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload as UploadIcon, FileSpreadsheet, ArrowRight, Zap, AlertCircle } from 'lucide-react';
import { uploadDataset, trainModels } from '../services/api';

function Upload({ setExperimentData, setDatasetSummary }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState(null);
  const [targetColumn, setTargetColumn] = useState('');
  const [tuneHyperparams, setTuneHyperparams] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [training, setTraining] = useState(false);
  const [error, setError] = useState('');
  const [uploadedFilename, setUploadedFilename] = useState('');

  // ── Upload Handler ──────────────────────────────────────────
  const handleFile = async (selectedFile) => {
    if (!selectedFile) return;
    if (!selectedFile.name.endsWith('.csv')) {
      setError('Only CSV files are supported');
      return;
    }

    setFile(selectedFile);
    setError('');
    setUploading(true);

    try {
      const res = await uploadDataset(selectedFile);
      setSummary(res.data.summary);
      setUploadedFilename(res.data.summary.filename);
      setDatasetSummary(res.data.summary);
      if (res.data.summary.column_names.length > 0) {
        setTargetColumn(res.data.summary.column_names[res.data.summary.column_names.length - 1]);
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  // ── Train Handler ───────────────────────────────────────────
  const handleTrain = async () => {
    if (!targetColumn) {
      setError('Please select a target column');
      return;
    }

    setError('');
    setTraining(true);

    try {
      const res = await trainModels({
        filename: uploadedFilename,
        target_column: targetColumn,
        test_size: 0.2,
        tune_hyperparams: tuneHyperparams,
      });
      setExperimentData(res.data);
      navigate('/results');
    } catch (err) {
      setError(err.response?.data?.detail || 'Training failed');
    } finally {
      setTraining(false);
    }
  };

  // ── Drag & Drop ─────────────────────────────────────────────
  const handleDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const handleDragLeave = () => setDragOver(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    handleFile(droppedFile);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">New Experiment</h1>
        <p className="page-subtitle">Upload a CSV dataset, select your target, and train models automatically.</p>
      </div>

      {error && (
        <div className="auth-error animate-fade-in" style={{ marginBottom: '20px' }}>
          <AlertCircle size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
          {error}
        </div>
      )}

      {/* Step 1: Upload */}
      {!summary && (
        <div
          className={`upload-zone animate-fade-in ${dragOver ? 'drag-over' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={(e) => handleFile(e.target.files[0])}
            style={{ display: 'none' }}
            id="file-upload"
          />
          {uploading ? (
            <div className="loading-overlay" style={{ padding: '16px' }}>
              <div className="spinner"></div>
              <p className="loading-text">Uploading and analyzing dataset...</p>
            </div>
          ) : (
            <>
              <div className="upload-icon"><UploadIcon size={28} /></div>
              <div className="upload-title">Drop your CSV here or click to browse</div>
              <div className="upload-desc">
                Supports any structured CSV file • Auto-detects problem type
              </div>
            </>
          )}
        </div>
      )}

      {/* Step 2: Dataset Summary */}
      {summary && !training && (
        <div className="animate-fade-in">
          {/* Summary Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple"><FileSpreadsheet size={24} /></div>
              <div className="stat-info">
                <div className="stat-label">File</div>
                <div className="stat-value" style={{ fontSize: '16px', wordBreak: 'break-all' }}>
                  {file?.name}
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green"><span style={{fontSize: '20px'}}>📏</span></div>
              <div className="stat-info">
                <div className="stat-label">Rows</div>
                <div className="stat-value">{summary.rows.toLocaleString()}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon blue"><span style={{fontSize: '20px'}}>📊</span></div>
              <div className="stat-info">
                <div className="stat-label">Columns</div>
                <div className="stat-value">{summary.columns}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon amber"><span style={{fontSize: '20px'}}>⚠️</span></div>
              <div className="stat-info">
                <div className="stat-label">Missing Values</div>
                <div className="stat-value">{summary.total_missing}</div>
              </div>
            </div>
          </div>

          {/* Data Preview */}
          <div className="card" style={{ marginBottom: '24px' }}>
            <div className="card-header">
              <div className="card-title">Data Preview (First 10 Rows)</div>
            </div>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    {summary.column_names.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {summary.preview.map((row, i) => (
                    <tr key={i}>
                      {summary.column_names.map((col) => (
                        <td key={col}>{String(row[col] ?? '')}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Column Types */}
          <div className="card" style={{ marginBottom: '24px' }}>
            <div className="card-header">
              <div className="card-title">Column Information</div>
            </div>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr><th>Column</th><th>Type</th><th>Missing</th></tr>
                </thead>
                <tbody>
                  {summary.column_names.map((col) => (
                    <tr key={col}>
                      <td style={{ fontWeight: 600 }}>{col}</td>
                      <td><span className="badge badge-blue">{summary.dtypes[col]}</span></td>
                      <td>
                        <span className={`badge ${summary.missing_values[col] > 0 ? 'badge-amber' : 'badge-green'}`}>
                          {summary.missing_values[col]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Step 3: Target Selection & Train */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Configure & Train</div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="target-select">Target Column</label>
              <select
                id="target-select"
                className="input-field"
                value={targetColumn}
                onChange={(e) => setTargetColumn(e.target.value)}
              >
                {summary.column_names.map((col) => (
                  <option key={col} value={col}>{col}</option>
                ))}
              </select>
            </div>

            <label className="checkbox-group">
              <input
                type="checkbox"
                checked={tuneHyperparams}
                onChange={(e) => setTuneHyperparams(e.target.checked)}
                id="tune-checkbox"
              />
              <span className="checkbox-label">
                Enable hyperparameter tuning (slower but may improve results)
              </span>
            </label>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                id="train-button"
                className="btn btn-primary btn-lg"
                onClick={handleTrain}
                disabled={training}
              >
                <Zap size={18} />
                {tuneHyperparams ? 'Train & Tune Models' : 'Train Models'}
                <ArrowRight size={16} />
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => { setSummary(null); setFile(null); setError(''); }}
              >
                Upload Different File
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Training in Progress */}
      {training && (
        <div className="card animate-fade-in">
          <div className="loading-overlay">
            <div className="spinner"></div>
            <p className="loading-text">
              Training {tuneHyperparams ? 'and tuning' : ''} ML models... This may take a moment.
            </p>
            <div className="loading-bar" style={{ maxWidth: '400px', marginTop: '24px' }}>
              <div className="loading-bar-fill"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Upload;
