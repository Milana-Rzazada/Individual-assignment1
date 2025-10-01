// components/Counter.tsx
import React, { useState } from "react";

const Counter: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="card-counter">
      <h2>Counter Component</h2>
      <p>Current Count: {count}</p>
      <button className="btn btn-primary" onClick={() => setCount(count + 1)}>Increase</button>
      <button className="btn btn-ghost" onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  );
};

export default Counter;
