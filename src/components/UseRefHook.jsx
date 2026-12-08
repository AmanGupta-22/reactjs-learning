import React, { useEffect, useRef, useState } from 'react'

const UseRefHook = () => {
    const[count,setCount]=useState(0);
    console.log("yaha pe")
    let val=useRef(0);
    function Clickhandler()
    {
        val.current=val.current+1;
        console.log(val.current)
        setCount(count+1)

    }
    useEffect(()=>{
        console.log("main fiir se render hogya")
    })
  return (
    <div>
      <button onClick={Clickhandler}>submit</button>
      Count:{count}
    </div>
  )
}

export default UseRefHook
