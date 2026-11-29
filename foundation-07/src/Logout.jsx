import { useState } from 'react';
import { authService } from './services/authService';

export default function Logout({ onLogout }) {
  const [confirming, setConfirming] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await authService.logout();
    } catch {
      // Ignore API errors — always clear local state
    }
    setLoggingOut(false);
    onLogout();
  };

  if (confirming) {
    return (
      <div className="confirm">
        <p>Are you sure you want to sign out?</p>
        <div className="actions">
          <button className="btn btn-outline" onClick={() => setConfirming(false)}>
            Cancel
          </button>
          <button
            className="btn btn-primary danger"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? 'Signing out…' : 'Yes, sign out'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <button className="btn btn-outline danger" onClick={() => setConfirming(true)}>
      Sign out
    </button>
  );
}
