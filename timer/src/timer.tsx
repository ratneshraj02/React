import * as React from 'react';
import './timer.css';

const INITIAL_SECONDS = 5 * 60; // 5 minutes

function formatTime(totalSeconds: number): string {
	const safeSeconds = Math.max(0, Math.floor(totalSeconds));
	const minutes = Math.floor(safeSeconds / 60);
	const seconds = safeSeconds % 60;

	return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function Timer() {
	const [secondsLeft, setSecondsLeft] = React.useState<number>(INITIAL_SECONDS);
	const [isRunning, setIsRunning] = React.useState<boolean>(false);
	const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

	function clearTimerInterval() {
		if (intervalRef.current !== null) {
			clearInterval(intervalRef.current);
			intervalRef.current = null;
		}
	}

	function addSeconds(amount: number) {
		setSecondsLeft((prev) => prev + amount);
	}

	function handleStart() {
		if (intervalRef.current !== null || secondsLeft <= 0) return;

		setIsRunning(true);
		intervalRef.current = setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					clearTimerInterval();
					setIsRunning(false);
					return 0;
				}
				return prev - 1;
			});
		}, 1000);
	}

	function handleStop() {
		clearTimerInterval();
		setIsRunning(false);
	}

	function handleReset() {
		clearTimerInterval();
		setIsRunning(false);
		setSecondsLeft(INITIAL_SECONDS);
	}

	React.useEffect(() => {
		return () => clearTimerInterval();
	}, []);

	return (
		<div className="timer">
			<h1>Timer</h1>
			<p className="timer__time">{formatTime(secondsLeft)}</p>

			<div className="timer__actions">
				<button type="button" onClick={() => addSeconds(30)}>
					Add 30s
				</button>
				<button type="button" onClick={() => addSeconds(60)}>
					Add 1min
				</button>
				<button type="button" onClick={() => addSeconds(60 * 5)}>
					Add 5min
				</button>
			</div>

			<div className="timer__controls">
				<button
					type="button"
					className="timer__start"
					onClick={handleStart}
					disabled={isRunning || secondsLeft <= 0}
				>
					Start
				</button>
				{isRunning && (
					<button type="button" className="timer__stop" onClick={handleStop}>
						Stop
					</button>
				)}
				{secondsLeft !== INITIAL_SECONDS && (
					<button type="button" className="timer__reset" onClick={handleReset}>
						Reset
					</button>
				)}
			</div>
		</div>
	);
}

export default Timer;
