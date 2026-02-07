import logo from './logo.svg';
import './App.css';
import CounterState from './CounterState';
import CounterRef from './CounterRef';
import DependecyArray from './DependecyArray';
import ReactMemo from './ReactMemo';
import { useCallback, useMemo, useState } from 'react';

function App() {
  const [demo, setdemo] = useState(0)
  const memouser = useMemo(()=>{
    return {
      name : "jyoti",
      age : 22
    }
  },[])
  const user ={
      name : "jyoti",
      age : 22
    }
    const handleClick = useCallback(()=>{
      console.log("clicked")
    },[])
    // const handleClick =()=>{
    //   console.log("clicked")
    // }
  return (
    <div className="App">
      <button onClick={()=>setdemo(demo+1)}>click</button>
      <h1>{demo}</h1>
      {/* <CounterState/>
      <CounterRef/> */}
      {/* <DependecyArray/> */}
      {/* <ReactMemo value={demo}/> */}
      {/* <ReactMemo demo={user}/> */}
      <ReactMemo onClick={handleClick}/>
      {/* <ReactMemo demo={memouser}/> */}
    </div>
  );
}

export default App;
