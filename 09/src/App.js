import React from 'react';
import { teas } from './data.js';

export const App = () => {
	return React.createElement(
		'div',
		{
			style: { color: 'red' },
		},
		[
			React.createElement('h1', { key: 'h1' }, 'Hello World'),
			React.createElement('p', { key: 'p' }, 'This is the paragraph'),

			React.createContext(
				'ul',
				{ key: 'ul' },
				teas.map((tea) =>
					React.createElement(
						'li',
						{ key: tea.id },
						`${tea.name} : ${tea.description}`,
					),
				),
			),
		],
	);
};
