import React from "react";

// const ReactMemo = ({ demo }) => {
//     console.log("rendered memo");
//     return <div>{demo.name}</div>;
// };

// function forEqual(prevProps, nextProps) {
//     return prevProps.demo.name === nextProps.demo.name
// }

// export default React.memo(ReactMemo, forEqual);


const ReactMemo = ({onClick}) => {
  console.log('component rendered')
  return (
    <div>
      <button onClick={onClick}>click me</button>
    </div>
  )
}

export default React.memo(ReactMemo)

