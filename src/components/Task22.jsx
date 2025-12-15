import React from "react"
import { useState } from "react"; 

let interval;
const Task22 = () => {   
    
   const [count, setCount] = useState(0); 
   function handleCount()
   {
        if(count < 5)
        {
            setCount(count + 1 )
        }else
        {
            setCount(0);
        }
   }
   return(
        <>
        <p>{count}</p>
        <button onClick={handleCount}>Zwiększ</button>
      
        </>
     );
}; 

export default Task22;