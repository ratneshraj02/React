
import './App.css';
import { useRandomUser } from './hooks/use-random-user';
import Counter from './components/counter';

function App() {
	const { user, fetchRandomUser, isFetching, error } = useRandomUser();

	return (
		<div>
			<Counter />
      {new Array(2).fill(null).map((_, idx) => (
        <Counter key={`counter-${idx}`} />
			))}
			<div>
				{isFetching ? (
					<h1>Loading...</h1>
				) : user ? (
					<h1>
						{user.name.first} {user.name.last}
					</h1>
				) : (
					<p>User not found</p>
				)}
				<button
					onClick={fetchRandomUser}
					disabled={isFetching}>
					Fetch User
				</button>
				{error && <div>{error}</div>}
			</div>
		</div>
	);
}

export default App;
