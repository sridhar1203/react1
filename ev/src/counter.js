import React, { useState } from 'react';

export const Counter = () => {
  const [state, setState] = useState(0);

  function increment() {
    setState(state+1);
  }

  function decrement() {
    setState(state-1);
  }

  return (
    <div>
      <h2>Count: {state}</h2>

      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
};

export default Counter;
