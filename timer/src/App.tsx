import * as React from 'react';
import './App.css';
import Stopwatch from './stopwatch';
import Timer from './timer';

function App() {
	const [tab, setTab] = React.useState<'timer' | 'stopwatch'>('timer');

	return (
		<div className="app">
			<nav className="app__tabs">
				<button
					type="button"
					onClick={() => setTab('timer')}
					aria-pressed={tab === 'timer'}
				>
					Timer
				</button>
				<button
					type="button"
					onClick={() => setTab('stopwatch')}
					aria-pressed={tab === 'stopwatch'}
				>
					Stopwatch
				</button>
			</nav>

			<div className={`panel ${tab === 'timer' ? 'panel--active' : 'panel--hidden'}`}>
				<Timer />
			</div>
			<div className={`panel ${tab === 'stopwatch' ? 'panel--active' : 'panel--hidden'}`}>
				<Stopwatch />
			</div>
		</div>
	);
}

export default App;
