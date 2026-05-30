"use client";
import { useEffect, useState, memo } from "react";
import BinaryStream from "./BinaryStream";

const faces = [
  "bg-cyan-500 shadow-[0_0_12px_rgba(50,150,255,0.8)]",     // front
  "bg-cyan-500 shadow-[0_0_12px_rgba(50,150,255,0.8)]",     // back
  "bg-cyan-500 shadow-[0_0_12px_rgba(50,150,255,0.8)]",     // top
  "bg-red-600 shadow-[0_0_15px_rgba(255,80,50,0.9)]",     // left
  "bg-red-600 shadow-[0_0_15px_rgba(255,80,50,0.9)]",     // bottom
  "bg-red-600 shadow-[0_0_15px_rgba(255,80,50,0.9)]"
];

export const CubeSquare = memo(function CubeSquare({ filled }: { filled: boolean }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  //const [isHovered, setIsHovered] = useState(false);

  // Random flip every 2–4s
  useEffect(() => {
    if (!filled) return;
    const interval = setInterval(() => {
      const randAxis = Math.random() > 0.1 ? "x" : "y";
      const randDir = Math.random() > 0.1 ? 90 : -90;
     
      setRotation((prev) => ({
        ...prev,
        [randAxis]: prev[randAxis as "x" | "y"] + randDir,
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [filled]);

  if (!filled) {
    return <div className="w-1 h-1 sm:w-4 sm:h-4 bg-transparent m-[0.1px]" />;
  }

  return (
    <div
      className="relative w-1 h-1 sm:w-4 sm:h-4 group"
      style={{ perspective: "400px" }}
      // onMouseEnter={() => setIsHovered(true)}
      // onMouseLeave={() => setIsHovered(false)}
    >
      <BinaryStream />
      <div
        className={`absolute w-full h-full transition-all duration-500 [transform-style:preserve-3d] shadow-lg 
          group-hover:opacity-0`}
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          backfaceVisibility: "hidden",
        }}
      >
        {/* Front */}
        <div className={`absolute w-full h-full ${faces[0]} backface-hidden rounded-sm`} />
        {/* Back */}
        <div
          className={`absolute w-full h-full ${faces[1]} backface-hidden rounded-sm`}
          style={{ transform: "rotateY(180deg) translateZ(0.5px)" }}
        />
        {/* Top */}
        <div
          className={`absolute w-full h-full ${faces[2]} backface-hidden rounded-sm `}
          style={{ transform: "rotateX(90deg) translateZ(16px)" }}
        />
        {/* Bottom */}
        <div
          className={`absolute w-full h-full ${faces[3]} backface-hidden rounded-sm`}
          style={{ transform: "rotateX(-90deg) translateZ(16px)" }}
        />
        {/* Left */}
        <div
          className={`absolute w-full h-full ${faces[4]} backface-hidden  rounded-sm`}
          style={{ transform: "rotateY(-90deg) translateZ(16px)" }}
        />
        {/* Right */}
        <div
          className={`absolute w-full h-full ${faces[5]} backface-hidden rounded-sm`}
          style={{ transform: "rotateY(90deg) translateZ(16px)" }}
        />
      </div>
    </div>
  );
});

export const SkillCube = memo(function SkillCube({ 
    currentMatrix,
    nextMatrix,
    row,
    col,
   // isInitialized
}: { 
    currentMatrix: number[][],
    nextMatrix: number[][],
    row: number,
    col: number,
    //isInitialized: boolean
}) {
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [isTransitioning, setIsTransitioning] = useState(false);
    
    const currentState = currentMatrix?.[row]?.[col] === 1;
    const nextState = nextMatrix?.[row]?.[col] === 1;
    
    // Don't animate until fully initialized
    useEffect(() => {
        //if (!isInitialized) return;
        
        if (currentState !== nextState) {
            setIsTransitioning(true);
            const randAxis = Math.random() > 0.5 ? "x" : "y";
            const randDir = 180; // Consistent rotation direction
            
            setRotation(prev => ({
                ...prev,
                [randAxis]: prev[randAxis as "x" | "y"] + randDir,
            }));

            const timer = setTimeout(() => {
                setIsTransitioning(false);
            }, 700); // Match transition duration

            return () => clearTimeout(timer);
        }
    }, [currentState, nextState]);

    const activeFace = "bg-cyan-500 shadow-[0_0_12px_rgba(50,150,255,0.8)]";
    const transparentFace = "bg-transparent";

    if (!currentState && !nextState && !isTransitioning) {
        return <div className="w-1 h-1 sm:w-4 sm:h-4" />;
    }

    return (
        <div className="relative w-1 h-1 sm:w-4 sm:h-4" style={{ perspective: "400px" }}>
            <div
                className="absolute w-full h-full transition-all duration-700 ease-in-out [transform-style:preserve-3d]"
                style={{
                    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                    backfaceVisibility: "hidden",
                }}
            >
                {/* Front face - current state */}
                <div className={`absolute w-full h-full ${currentState ? activeFace : transparentFace} backface-hidden rounded-sm`} />
                
                {/* All other faces - next state */}
                {["back", "top", "bottom", "left", "right"].map((face, index) => (
                    <div
                        key={index}
                        className={`absolute w-full h-full ${nextState ? activeFace : transparentFace} backface-hidden rounded-sm`}
                        style={{
                            transform: face === "back" 
                                ? "rotateY(180deg) translateZ(0.5px)"
                                : face === "top"
                                ? "rotateX(90deg) translateZ(16px)"
                                : face === "bottom"
                                ? "rotateX(-90deg) translateZ(16px)"
                                : face === "left"
                                ? "rotateY(-90deg) translateZ(16px)"
                                : "rotateY(90deg) translateZ(16px)"
                        }}
                    />
                ))}
            </div>
        </div>
    );
});

