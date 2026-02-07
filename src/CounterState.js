import React, { useRef, useState } from "react";

const CounterState = () => {
  const [count, setCount] = useState(0);
    console.log("re rendered state")
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Click : {count}</button>
    </div>
  );
};

export default CounterState;
