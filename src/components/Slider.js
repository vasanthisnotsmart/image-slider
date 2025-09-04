import data from "./data";
import Dots from './Dots';
import { FaAngleLeft } from "react-icons/fa6";
import { FaChevronRight } from "react-icons/fa";
import { useState } from 'react';
export default function Slider() {
    const [curr, setCurr] = useState(1);
  const currentItem = data.find(item => item.id === curr);
  const leftClick = () => {
    if (curr !== 1) {
      setCurr(curr - 1);
      console.log(curr + "clicked");
    }
  }
  const rightClick = () => {
    if (curr !== 5) {
     
      setCurr(curr + 1);
    
    }
  }
  return (
    <div className="container"
      style={{
        backgroundImage: `url(${currentItem?.url})`,
        backgroundSize: "cover",
        backgorundPosition:"center",
    }}>
      <button className="left" onClick={leftClick}> <FaAngleLeft />  </button>
     

      <button className="right"onClick={rightClick}> <FaChevronRight/></button>
       <Dots current={curr} total={data.length} onDotClick={setCurr} />
    </div>
  );
}


