import * as React from 'react';
import './stopwatch.css';

function formatElapsedTime(totalSeconds: number): string {
	const safeSeconds = Math.max(0, Math.floor(totalSeconds));
	const minutes = Math.floor(safeSeconds / 60);
	const seconds = safeSeconds % 60;

	return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function Stopwatch() {
	const [elapsedSeconds, setElapsedSeconds] = React.useState<number>(0);
	const [isRunning, setIsRunning] = React.useState<boolean>(false);

	const startTimeRef = React.useRef<number | null>(null);
	const accumulatedMsRef = React.useRef<number>(0);

	const getCurrentElapsedMs = React.useCallback((): number => {
		if (startTimeRef.current !== null) {
			return accumulatedMsRef.current + (Date.now() - startTimeRef.current);
		}
		return accumulatedMsRef.current;
	}, []);

	function handleStart() {
		if (startTimeRef.current !== null) return;

		startTimeRef.current = Date.now();
		setIsRunning(true);
	}

	function handleStop() {
		if (startTimeRef.current === null) return;

		accumulatedMsRef.current += Date.now() - startTimeRef.current;
		startTimeRef.current = null;
		setElapsedSeconds(Math.floor(accumulatedMsRef.current / 1000));
		setIsRunning(false);
	}

	function handleReset() {
		startTimeRef.current = null;
		accumulatedMsRef.current = 0;
		setElapsedSeconds(0);
		setIsRunning(false);
	}

	React.useEffect(() => {
		if (!isRunning) return;

		const syncDisplay = () => {
			setElapsedSeconds(Math.floor(getCurrentElapsedMs() / 1000));
		};

		syncDisplay();
		const intervalId = setInterval(syncDisplay, 250);

		return () => clearInterval(intervalId);
	}, [isRunning, getCurrentElapsedMs]);

	return (
		<div className="stopwatch">
			<h1 className="stopwatch__time">{formatElapsedTime(elapsedSeconds)}</h1>

			<div className="stopwatch__controls">
				{!isRunning && (
					<button
						type="button"
						className="stopwatch__start"
						onClick={handleStart}
					>
						{elapsedSeconds > 0 ? 'Resume' : 'Start'}
					</button>
				)}
				{isRunning && (
					<button type="button" className="stopwatch__stop" onClick={handleStop}>
						Stop
					</button>
				)}
				{elapsedSeconds > 0 && (
					<button type="button" className="stopwatch__reset" onClick={handleReset}>
						Reset
					</button>
				)}
			</div>
		</div>
	);
}

export default Stopwatch;
