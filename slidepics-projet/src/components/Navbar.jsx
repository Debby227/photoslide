import React from 'react';
import {Link} from "react-router-dom"
import { NavData } from '../data/NavData';
  


function Navbar() {
  return (
    <div className='nav'>
      <div className='title'>
        <h2> 🎀  𝐵𝑒𝒶𝓊𝓉𝓎 𝒞𝒶𝒻𝑒  🌸 </h2>
      </div>
      <div className="links">
        <ul>
          {NavData.map((props,index) =>(
            <li key={index}><Link to= {props.link} style={{textDecoration:"none",color:"#615050ff"}}>{props.name}</Link></li> 
          ))}
        </ul>
      </div>
      
  

    
    </div>
  );
}

export default Navbar;
