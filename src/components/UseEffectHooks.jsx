import  { useEffect, useState } from 'react'


const UseEffectHooks = () => {
    // const[counter, setCounter]=useState(0);
    // const[total, setTotal]=useState(1);
    // function handleClick()
    // {
    //     setCounter(counter+1);
    // }
    // function totalHandler(){
    //     setTotal(total+1);
    // }
//   variation 1...........................
    // useEffect(()=>{
    //     alert('i will run on every render')
    // })

    // variation 2............................
    //run only first render
    // useEffect(()=>{
    //     alert("i will  run only first render")
    // },[]);
    

    // variation 3..............................
    // useEffect(()=>{
    //     alert('i will run every time when count is updated')
    // },[counter])

    // variation 4................................
    // useEffect(()=>
    // {
    //     alert("i will run every time when counter/total is updated")
    // },[counter,total])

    // variation 5...............................
    // isme cleanup function use krenge
    // useEffect(()=>
    // {
    //     alert("counter is updated")
    //     return ()=>
    //     {
    //         alert("counter is unmounted from UI")
    //     }
    // },[counter])
  return (
    <div>
      {/* <button onClick={handleClick}>click for count</button>
      count is:{counter}
      <button onClick={totalHandler}>total count</button>
      total is :{total} */}
    </div>
  )
}

export default UseEffectHooks
