import { useState } from 'react';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';
import BrokenCup from './BrokenCup';
// import { ErrorBoundary } from '../ErrorBoundary.jsx';
import { ErrorBoundary, getErrorMessage } from 'react-error-boundary';

export default function App() {
	return (
		<ErrorBoundary
			fallbackRender={({ error, resetErrorBoundary }) => (
				<div role="alert">
					<pre>{getErrorMessage(error)}</pre>
					<button onClick={resetErrorBoundary}>Try again</button>
				</div>
			)}
			onError={(error, info) => {
				
			}}
			onReset={() => {
				
			}}>
			<h1>Hello World</h1>
			<BrokenCup />
		</ErrorBoundary>
	);
}
