export default function Profile({ user, onLogout }) {
  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="avatar">
          {(user?.username || 'U').charAt(0).toUpperCase()}
        </div>
        <h2>{user?.username || 'User'}</h2>
        <p className="email">{user?.email || '—'}</p>
        <div className="badge role">{user?.role || 'User'}</div>

        <div className="details">
          <div className="detail">
            <span className="label">Username</span>
            <span className="value">{user?.username || '—'}</span>
          </div>
          <div className="detail">
            <span className="label">Email</span>
            <span className="value">{user?.email || '—'}</span>
          </div>
          <div className="detail">
            <span className="label">Role</span>
            <span className="value">{user?.role || '—'}</span>
          </div>
          <div className="detail">
            <span className="label">Member since</span>
            <span className="value">Nov 2026</span>
          </div>
        </div>

        <button className="btn btn-primary danger" onClick={onLogout}>
          Sign out
        </button>
      </div>
    </div>
  );
}
