// app/components/Hero.tsx
"use client";
import React, { useState, useEffect } from "react";
import { textToMatrix, normalizeMatrices, pixelfont } from "./PixelFont";
import { CubeSquare, SkillCube } from "./PixelCube";
import { RotationProvider } from "./CubeRotationContext";
import userdata from "@/data/userdata";

const name = pixelfont(userdata.name);

// Preprocess matrices to ensure consistent dimensions
const SKILLS_RAW_MATRIX = userdata.titles.map(textToMatrix);
const SKILLS_PADDED_MATRIX = normalizeMatrices(SKILLS_RAW_MATRIX);

// Calculate max dimensions once
const MAX_ROWS = Math.max(...SKILLS_PADDED_MATRIX.map(matrix => matrix.length));
const MAX_COLS = Math.max(...SKILLS_PADDED_MATRIX.map(matrix => matrix[0].length));

const GridLetter = ({ gridText }: { gridText: number[][][] })=>(
   
    <div className="flex mb-6">
        {gridText.map((matrix, i)=>(
            <div className="inline-block mr-4" key={i}>
                {matrix.map((row, rIdx) => (
                    <div key={rIdx} className="flex">
                        {row.map((cell, cIdx) => (
                           <CubeSquare key={cIdx} filled={cell === 1} />
                        ))}
                    </div>
                ))}
            </div>
        ))}
    </div>
);

const SkillsGrid = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cycleCount, setCycleCount] = useState(0); // Tracks how many times we've wrapped
   // const [isInitialized, setIsInitialized] = useState(false);
    

    const nextIndex = (currentIndex + 1) % SKILLS_PADDED_MATRIX.length;

    useEffect(() => {
        // Allow initial render to complete
       // setIsInitialized(true);

        const interval = setInterval(() => {
            setCurrentIndex(prev => {
                
                const next = (prev + 1) % SKILLS_PADDED_MATRIX.length;

                // Increment cycleCount when we wrap back to the first skill
                if (next === 0) {
                    setCycleCount(c => c + 1);
                }

                return next;
            });
        }, 5000);

        return () => clearInterval(interval);
    }, [currentIndex]);

    return (
        <div
            key={`grid-${currentIndex}`} // Force remount on cycle restart
            className="flex flex-col items-center gap-[1px]"
            style={{ minHeight: `${MAX_ROWS * 32}px`, minWidth: `${MAX_COLS * 32}px` }}
        >
            {Array(MAX_ROWS).fill(0).map((_, rowIdx) => (
                <div key={rowIdx} className="flex gap-[1px]">
                    {Array(MAX_COLS).fill(0).map((_, colIdx) => (
                        <SkillCube
                            key={`${rowIdx}-${colIdx}-${cycleCount}`} // Include cycleCount in key
                            currentMatrix={SKILLS_PADDED_MATRIX[currentIndex]}
                            nextMatrix={SKILLS_PADDED_MATRIX[nextIndex]}
                            row={rowIdx}
                            col={colIdx}
                           // isInitialized={isInitialized}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
};


export default function Hero() {
 

  return (
    <RotationProvider>
      <section className="min-h-screen flex flex-col items-center justify-center bg-black/10 backdrop-blur-md text-gray-400">
        <div className="flex mb-6">
          <GridLetter gridText={name} />
        </div>
        <div className="flex mb-6">
          <SkillsGrid />
        </div>
      </section>
    </RotationProvider>
  );
}
