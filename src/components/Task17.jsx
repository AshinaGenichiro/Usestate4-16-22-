import { useState } from "react";

const ClickAndChange = () =>{
    
    const [color,setColor] = useState("#000000");
    function changeColor()
    {
        return '#' + Math.random().toString(16).substr(-6);
    }

    return (
        <div style = {{width:"100px", height:"100px",backgroundColor:color,border:"2px solid yellow"}} onClick={()=>setColor(changeColor())}></div>
        
    );
};
export default ClickAndChange;
