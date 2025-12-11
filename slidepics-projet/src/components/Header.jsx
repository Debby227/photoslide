import React, { useState, useEffect } from "react";
import {CarouselData} from "../data/CarouselData.js"

function Effects() {
  const [Carousel, setCarousel] = useState(0);
  
  useEffect(() => {
    const render = setInterval(() => {
      setCarousel((prev) => (prev + 1) % CarouselData.length);
    }, 4000);
    return () => clearInterval(render);
  }, []);

  return (
    <div className="carousel-container"  >
      <div 
        className="carousel-inner"
        style={{
        transform: `translateX(-${Carousel * 100}%)`,
        transition: "transform 0.5s ease-in-out",
        display: "flex",
       
        
        
}}

      >
        {CarouselData.map((item, index) => (
          <div className="carousel-slide"
          style={{
            marginTop:'100px',
            backgroundColor:"#dbbcbcff",
            width:"40px",
            height:"80vh",
             
            
          }}
          key={index}>
            <h1 style={{color:"#3A2C2C",marginRight:"69%",position:"relative",top:"100px",fontSize:"45px",textAlign:"start"}}>
              {item.title}</h1>
            <img style={{height:"450px",marginLeft:'450px',position:"relative",bottom: "50px"}}
            src={item.image} alt="Image" width={700} />
            <p style={{marginRight:"65%",position:"relative",bottom:"340px",fontSize:'20px',textAlign:"start",color:"#635959ff"}}>
              {item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Effects;


 