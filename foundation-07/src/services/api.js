import axios from 'axios';
import { tokenStore } from './tokenStore.js';

const BASE_URL = import.meta.env.VITE_API_URL;

export const api = axios.create({
	baseURL: BASE_URL,
	headers: {
		'Content-Type': 'application/json',
	},
});

// Attach the access token to every request
api.interceptors.request.use((config) => {
	const token = tokenStore.getAccess();
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

// Handle 401 responses: clear tokens and notify the app so it can redirect to login
api.interceptors.response.use(
	(response) => response,
	async (error) => {
		if (error.response?.status === 401) {
			tokenStore.clean();
			window.dispatchEvent(new Event('auth:expired'));
		}
		return Promise.reject(error);
	},
);
