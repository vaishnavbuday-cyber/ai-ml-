import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Results from './pages/Results';
import History from './pages/History';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import { getMe } from './services/api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [experimentData, setExperimentData] = useState(null);
  const [datasetSummary, setDatasetSummary] = useState(null);

  useEffect(() => {
    // Check for existing token on mount
    const token = localStorage.getItem('automl_token');
    if (token) {
      getMe()
        .then((res) => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('automl_token');
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogin = (userData, token) => {
    localStorage.setItem('automl_token', token);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('automl_token');
    setUser(null);
    setExperimentData(null);
    setDatasetSummary(null);
  };

  if (loading) {
    return (
      <div className="loading-overlay" style={{ minHeight: '100vh' }}>
        <div className="spinner"></div>
        <p className="loading-text">Loading AutoML Dashboard...</p>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Landing user={user} />} />
        <Route
          path="/login"
          element={
            user ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />
          }
        />
        <Route
          path="/signup"
          element={
            user ? <Navigate to="/dashboard" /> : <Signup onLogin={handleLogin} />
          }
        />

        {/* App routes (with sidebar) */}
        <Route
          path="/dashboard"
          element={
            <div className="app-layout">
              <Sidebar user={user} onLogout={handleLogout} active="dashboard" />
              <main className="main-content">
                <Dashboard
                  user={user}
                  experimentData={experimentData}
                  datasetSummary={datasetSummary}
                />
              </main>
            </div>
          }
        />
        <Route
          path="/upload"
          element={
            <div className="app-layout">
              <Sidebar user={user} onLogout={handleLogout} active="upload" />
              <main className="main-content">
                <Upload
                  setExperimentData={setExperimentData}
                  setDatasetSummary={setDatasetSummary}
                />
              </main>
            </div>
          }
        />
        <Route
          path="/results"
          element={
            <div className="app-layout">
              <Sidebar user={user} onLogout={handleLogout} active="results" />
              <main className="main-content">
                <Results experimentData={experimentData} />
              </main>
            </div>
          }
        />
        <Route
          path="/history"
          element={
            <div className="app-layout">
              <Sidebar user={user} onLogout={handleLogout} active="history" />
              <main className="main-content">
                <History user={user} />
              </main>
            </div>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
