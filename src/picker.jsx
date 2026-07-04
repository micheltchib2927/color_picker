import React, {useState} from 'react'
import './App.css'

function Picker () {

    const [boxColor, setboxColor] = useState("#00FFFF")
    
    const changeColor = (event) => {
        setboxColor(event.target.value)
    }

    return(
    <div className="container">
        <div style={{backgroundColor: boxColor}} className = "box">{boxColor}</div>

        <input type="color" onChange={changeColor}/>
    </div>)

}

export default Picker
