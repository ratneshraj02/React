import { useEffect, useState } from 'react';
import { authService } from './services/authService';

export default function Homepage({ user, onLogout }) {
  const [health, setHealth] = useState(null);
  const [healthError, setHealthError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [serverTime, setServerTime] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function fetchHealth() {
      try {
        const start = Date.now();
        const data = await authService.healthCheck();
        const ms = Date.now() - start;
        if (!cancelled) {
          setHealth({ ...data, responseTime: `${ms}ms` });
          setHealthError(null);
          setServerTime(new Date().toLocaleTimeString());
        }
      } catch (err) {
        if (!cancelled) {
          setHealthError(err.message || 'Server unreachable');
          setHealth(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchHealth();
    return () => {
      cancelled = true;
    };
  }, []);

  const status = health ? 'online' : healthError ? 'offline' : 'checking';

  return (
    <div className="homepage">
      <header className="home-header">
        <div className="welcome">
          <h1>Welcome back, <span>{user?.username || 'User'}</span>!</h1>
          <p>
            You're signed in as <strong>{user?.role || 'User'}</strong>
            ({user?.email || 'no email'}).
          </p>
        </div>
        <div className="avatar">
          {(user?.username || 'U').charAt(0).toUpperCase()}
        </div>
      </header>

      <div className="grid">
        {/* Health check card */}
        <article className="card health-card">
          <div className="card-header">
            <h2>System Health</h2>
            <span className={`pill status-${status}`}>
              {status === 'online' ? '🟢 Online' : status === 'offline' ? '🔴 Offline' : '⏳ Checking…'}
            </span>
          </div>
          <div className="card-body">
            {loading ? (
              <p>Fetching health data…</p>
            ) : healthError ? (
              <div className="empty">
                <p className="error">Unable to reach the server.</p>
                <p className="hint">{healthError}</p>
              </div>
            ) : (
              <div className="health-detail">
                <div className="metric">
                  <span className="label">Status</span>
                  <span className="value">Operational</span>
                </div>
                <div className="metric">
                  <span className="label">Response time</span>
                  <span className="value">{health.responseTime || '—'}</span>
                </div>
                <div className="metric">
                  <span className="label">Server time</span>
                  <span className="value">{serverTime}</span>
                </div>
                {health && typeof health === 'object' && (
                  <div className="raw">
                    <span className="label">Payload</span>
                    <pre className="value">{JSON.stringify(health, null, 2)}</pre>
                  </div>
                )}
              </div>
            )}
          </div>
        </article>

        {/* Account card */}
        <article className="card account-card">
          <div className="card-header">
            <h2>Account</h2>
          </div>
          <div className="card-body">
            <div className="account-list">
              <div className="account-item">
                <span className="label">Username</span>
                <span className="value">{user?.username || '—'}</span>
              </div>
              <div className="account-item">
                <span className="label">Email</span>
                <span className="value">{user?.email || '—'}</span>
              </div>
              <div className="account-item">
                <span className="label">Role</span>
                <span className="value badge">{user?.role || 'User'}</span>
              </div>
              <div className="account-item">
                <span className="label">Member since</span>
                <span className="value">Nov 2026</span>
              </div>
            </div>
          </div>
          <div className="card-footer">
            <button className="btn btn-outline" onClick={onLogout}>
              Sign out
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
