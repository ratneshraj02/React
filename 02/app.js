import React from 'https://esm.sh/react@19.2.0';
import ReactDOM from 'https://esm.sh/react-dom@19.2.0/client';

const Chai = (props) => {
	return React.createElement('div', {}, [
		React.createElement('h1', null, props.name),
		React.createElement(
			'p',
			null,
			props.description || 'This is a simple React component.',
		),
	]);
};

const App = () => {
	return React.createElement(
		'div',
		{
			className: 'container',
		},
		[
			React.createElement('h1', null, 'Welcome to the Chai App!'),
			React.createElement(Chai,{
				name: 'Lemon Chai',
				description: 'This is a simple React component.',
			}),
		],
	);
};

const container = document.getElementById('root');
ReactDOM.createRoot(container).render(React.createElement(App));
