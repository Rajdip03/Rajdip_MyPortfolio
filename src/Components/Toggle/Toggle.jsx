import React from "react";
import './Toggle.css'

import {UilSun} from '@iconscout/react-unicons';
import { UilMoon } from '@iconscout/react-unicons';
import { themeContext } from '../../Context';
import { useContext } from 'react';
const Toggle =()=>{
    const theme= useContext(themeContext)
    const darkMode= theme.state.darkMode;
    const handleClick=()=>{
        theme.dispatch({type: 'Toggle'})
    }
    return(
        <div className="Toggle"onClick={handleClick}>
           <UilSun/>
           <UilMoon/>
           <div className="t-button"
           style={darkMode? {left:'2px'}: {right: '2px'}}
           >
           </div>
        </div>
    )
}
export default Toggle

