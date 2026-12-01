import * as React from 'react';


function Counter() {
  const [count, setCount] = React.useState(0);
   
    function increment() {
    setCount((count) => count + 1);
  }

  function decrement() {
    setCount((count) => (count > 0 ? count - 1 : 0));
  }     
  
    
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
}

export default Counter; 