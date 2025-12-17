import { useState } from "react";
import bulbOn from "../assets/bulb-on.jpg";
import bulboff from "../assets/bulb-off.jpg";
function Light() {
    const [bulb , setBulb] = useState(false);

    function toggleBulb(){
        setBulb(!bulb);
    }


const bulb1 = <img style={{width: '600px' ,height: '400px'}}
            src={bulboff}
            alt="Bulb off"/>

 
const bulb2 = <img style={{width: '600px' ,height: '400px'}}
            src={bulbOn}
            alt="Bulb on"/>           

            
return(
    <>
    {bulb ? bulb1 :bulb2}
    <button onClick={toggleBulb}> click me</button>
    </>
)
}
export default Light