import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

import "./App.css";

function App() {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });
  ``;
  console.log(mousePosition);

  useEffect(() => {
    let mouseMove = (e) => {
      // console.log("mouse moved", "X:", e.clientX, "Y:", e.clientY);
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", mouseMove);
    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  const [cursorType,setCursorType]=useState("default")

  const variants = {
    default: {
      x: mousePosition.x - 12.5,
      y: mousePosition.y - 12.5,
    },
    text:{
      x: mousePosition.x - 100,
      y: mousePosition.y - 100,
      width:200,                            
      height:200,
      backgroundColor: "#ff6347",
      mixBlendMode:"difference"
    }

  };

  const setToText=()=>{setCursorType("text")}
  const setToDefault=()=>{setCursorType("default")}
  return (
    <div className="APP">
      <motion.div variants={variants} animate={cursorType} transition={{type:"tween",ease:"backOut"}} className="cursor" />
      <div className="Paragraph" onMouseEnter={setToText} onMouseLeave={setToDefault}>
        Is this the real life? or is it just fantasy ?
      </div>
    </div>
  );
}



export default App;
