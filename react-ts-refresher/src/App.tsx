import { useState } from "react";
import "./App.css";
import { useRandomUser } from "./hooks/use-random-user";

function App() {
  const [count, setCount] = useState(0);
  const { user, fetchRandomUser, isFetching, error } = useRandomUser();

  function increment() {
    setCount((prev) => prev + 1);
  }

  function decrement() {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  }

  return (
    <div>
      <div>
        <h2>Count is {count}</h2>
        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
      </div>
      <br />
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
        <button onClick={fetchRandomUser} disabled={isFetching}>
          Fetch User
        </button>
        {error && <div>{error}</div>}
      </div>
    </div>
  );
}

export default App;