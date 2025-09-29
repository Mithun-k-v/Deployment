import React, { useState,useEffect } from 'react'

const Counter1 = () => {
    const[count,setCount]=useState(0);
    useEffect(() => {
     console.log("Initialized successfull");
    }, [])
    useEffect(() => {
        if(count>0){
      console.log("Value updated successfully")
        }
    }, [count])
    useEffect(() => {
   return()=>{

   }
    }, [])
    
    
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{setCount(count+1)}}>Increment</button>
      <button onClick={()=>{setCount(count-1)}}>Decrement</button>
    </div>
  )
}

export default Counter1
