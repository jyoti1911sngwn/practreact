import React, { useRef, useState } from "react";

const CounterRef = () => {
  let counter = useRef(0);
  const [render, setRender] = useState(0)
  const handlerefcount = () => {
    counter.current++;
    console.log(counter.current);
  };
  const handleRender=()=>{
    setRender(counter.current)
  }
  console.log("rendered ref");
  return (
    <div>
      <button onClick={handlerefcount}>ref counter : {counter.current}</button>
      <button onClick={handleRender}>cause a render</button>
    </div>
  );
};

export default CounterRef;
