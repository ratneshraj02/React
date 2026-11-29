import React, { useEffect, useState } from 'react';
import { authService } from './services/authService';

const HealthCheck = () => {
	const [healthData, setHealthData] = useState(null);
	const [error, setError] = useState(null);

	useEffect(() => {
		async function fetchHealth() {
			try {
				const data = await authService.healthCheck();
				console.log('Health Check Data:', data);
				setHealthData(data);
			} catch (error) {
				setError(error.message);
			}
		}

		fetchHealth();
	}, []);

	return (
		<div>
			{error && <p>{error}</p>}
			{healthData && <p>{healthData}</p>}
			{!healthData && !error && <p>Loading health check data...</p>}
		</div>
	);
};

export default HealthCheck;
