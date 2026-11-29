import { useState, useEffect } from 'react';
import './App.css';
import Login from './Login';
import Register from './Register';
import Profile from './Profile';
import Homepage from './Homepage';
import Logout from './Logout';
import { authService } from './services/authService';
import { tokenStore } from './services/tokenStore';

const LOGIN = 'login';
const REGISTER = 'register';
const HOME = 'home';
const PROFILE = 'profile';

export default function App() {
	const [user, setUser] = useState(() => tokenStore.getUser());
	const [tab, setTab] = useState(user ? HOME : LOGIN);

	// React to token expiration (401) coming from the API interceptor
	useEffect(() => {
		const onAuthExpired = () => {
			setUser(null);
			setTab(LOGIN);
		};
		window.addEventListener('auth:expired', onAuthExpired);
		return () => window.removeEventListener('auth:expired', onAuthExpired);
	}, []);

	const onAuthSuccess = async (data) => {
		const userFromResponse = data?.user || tokenStore.getUser();
		setUser(userFromResponse);
		setTab(HOME);

		// Login/register APIs sometimes return only tokens. Fetch the profile
		// so the homepage/profile has the user's details.
		if (!userFromResponse) {
			try {
				const profileData = await authService.profile();
				setUser(profileData.user || tokenStore.getUser() || profileData);
			} catch {
				// Best-effort profile fetch; proceed anyway
			}
		}
	};

	const onLogout = () => {
		setUser(null);
		setTab(LOGIN);
	};

	return (
		<div className="app">
			<nav className="navbar">
				<div className="brand">Foundation<span>07</span></div>
				<div className="nav-actions">
					{user && (
						<>
							<button
								className={`nav-link ${tab === HOME ? 'active' : ''}`}
								onClick={() => setTab(HOME)}
							>
								Home
							</button>
							<button
								className={`nav-link ${tab === PROFILE ? 'active' : ''}`}
								onClick={() => setTab(PROFILE)}
							>
								Profile
							</button>
							<Logout onLogout={onLogout} />
						</>
					)}
				</div>
			</nav>

			<main className="page">
				{user && tab === HOME ? (
					<Homepage user={user} onLogout={onLogout} />
				) : user && tab === PROFILE ? (
					<Profile user={user} onLogout={onLogout} />
				) : (
					<div className="auth-wrapper">
						<div className="tabs">
							<button
								className={`tab ${tab === LOGIN ? 'active' : ''}`}
								onClick={() => setTab(LOGIN)}
							>
								Log in
							</button>
							<button
								className={`tab ${tab === REGISTER ? 'active' : ''}`}
								onClick={() => setTab(REGISTER)}
							>
								Create account
							</button>
						</div>
						{tab === LOGIN ? (
							<Login
								onAuthSuccess={onAuthSuccess}
								onSwitch={() => setTab(REGISTER)}
							/>
						) : (
							<Register
								onAuthSuccess={onAuthSuccess}
								onSwitch={() => setTab(LOGIN)}
							/>
						)}
					</div>
				)}
			</main>
		</div>
	);
}
