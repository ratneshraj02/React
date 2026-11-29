import { api } from './api.js';
import { tokenStore } from './tokenStore.js';

/**
 * Normalize auth responses so login/register/profile work regardless of
 * the exact key names the API uses (camelCase, snake_case, or nested).
 */
function normalizeAuthResponse(data) {
	if (!data) return {};

	// Some APIs wrap the payload in a `data` property
	const payload = data.data && typeof data.data === 'object' ? data.data : data;

	const accessToken = payload.accessToken || payload.token || payload.access_token;
	const refreshToken = payload.refreshToken || payload.refresh_token;
	const user = payload.user || payload.profile || payload.account || payload.userData;

	return { accessToken, refreshToken, user };
}

export const authService = {
	async register({ username, password, email, role }) {
		console.log('Registering user:', { username, email, role, password });
		try {
			const { data } = await api.post('/users/register', {
				email :email,
				password :password,
				role :role,
				username :username,
			});
			console.log('Register Data:', data);
			const normalized = normalizeAuthResponse(data);
			if (normalized.accessToken) {
				tokenStore.setToken(normalized);
			}
			return normalized;
		} catch (error) {
			const message =
				error.response?.data?.message || error.message || 'Registration failed';
			throw new Error(message);
		}
	},

	async login({ email, password }) {
		try {
			const { data } = await api.post('/users/login', {
				email,
				password,
			});

			const normalized = normalizeAuthResponse(data);
			if (normalized.accessToken) {
				tokenStore.setToken(normalized);
			}
			return normalized;
		} catch (error) {
			const message =
				error.response?.data?.message || error.message || 'Login failed';
			throw new Error(message);
		}
	},

	async healthCheck() {
		try {
			const { data } = await api.get('/healthcheck');
			return data;
		} catch (error) {
			const message =
				error.response?.data?.message || error.message || 'Server error';
			throw new Error(message);
		}
	},

	async profile() {
		try {
			const { data } = await api.get('/users/profile');
			const normalized = normalizeAuthResponse(data);
			if (normalized.accessToken) {
				tokenStore.setToken(normalized);
			}
			return normalized;
		} catch (error) {
			const message =
				error.response?.data?.message ||
				error.message ||
				'Failed to fetch profile';
			throw new Error(message);
		}
	},

	async logout() {
		try {
			await api.post('/users/logout');
		} catch {
			// Ignore API errors — always clear local state
		}
		tokenStore.removeToken();
	},
};
