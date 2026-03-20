
import React, {useState} from "react";

export default function SwitchApp() {

    const [isOn, setIsOn] = useState(false);
    

    function handleOn() {
       
            setIsOn(true);
        }
    
    function handleOff() {
        
            setIsOn(false);
        }
    


    return (
        <div style={myStyle.Container}>
        
        <h1>Switch App</h1>

        <button style={myStyle.onButton} onClick={handleOn} >On</button>
        <button style={myStyle.offButton} onClick={handleOff}>Off</button>

        <h2 style={{color: isOn ? "green" : "gray"}}> 
            {isOn ? "On" : "Off"}
        </h2>

        </div>
    );
}
const myStyle = {
    Container: {
        textAlign: "center",
        marginTop: "20px",

    },

    onButton: {
        padding: "10px 20px",
        margin: "10px",
        border: "none",
        cursor: "pointer",
        borderRadius: "10px",
        color: "white",
        backgroundColor: "green",
    },
    offButton: {
         padding: "10px 20px",
        margin: "10px",
        border: "none",
        cursor: "pointer",
        borderRadius: "10px",
        color: "white",
        backgroundColor: "gray",
    },
};