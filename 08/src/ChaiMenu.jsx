import React, { useEffect, useState } from 'react';

const ChaiMenu = () => {
	const [menu, setMenu] = useState(null);

	useEffect(() => {
		try {
			async function fetchData() {
				const baseURL = import.meta.env.VITE_API_URL;
				fetch(`${baseURL}/all-chai`)
					.then((response) => response.json())
					.then((data) => {
						setMenu(data);
					})
					.catch((error) => console.error('Error fetching data :', error));
			}
			fetchData();
		} catch (error) {
			throw new Error(error.massage);
		}
	}, []);
	return (
		<div>
			<h2>Chai Menu</h2>
			<ul>
				{menu ? menu.map((e) => <li key={e.id}> {e.name}</li>) : 'Loading...'}
			</ul>
		</div>
	);
};

export default ChaiMenu;
