import React from 'https://esm.sh/react@19.2.0';
import ReactDOM from 'https://esm.sh/react-dom@19.2.0/client';

const App = () => {
	return React.createElement(
		'div',
		{
			className: 'container',
		},
		[
			React.createElement('h1', null, 'Hello, React!'),
			React.createElement('h1', null, 'This is a React App!'),
		],
	);
};

const container = document.getElementById('root');
ReactDOM.createRoot(container).render(React.createElement(App));
