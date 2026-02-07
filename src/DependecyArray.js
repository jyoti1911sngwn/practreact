import React, { useEffect, useState } from 'react'

const DependecyArray = () => {
    const [count, setcount] = useState(0)
    useEffect(()=>{
        console.log('ran use effect')
    }, [count])
  return (
    <div>
        <button onClick={()=> setcount(count+1)}>
            click : {count}
        </button>
      
    </div>
  )
}

export default DependecyArray
