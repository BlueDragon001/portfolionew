"use client";
import { createContext, useContext, useState, useCallback } from 'react';

type CubeContextType = {
  registerCube: (position: string) => void;
  requestRotation: (position: string) => boolean;
  markRotationComplete: (position: string) => void;
};

const CubeContext = createContext<CubeContextType | null>(null);

export function CubeProvider({ children }: { children: React.ReactNode }) {
  const [cubes, setCubes] = useState(new Set<string>());
  const [rotatedCubes, setRotatedCubes] = useState(new Set<string>());
  const [isRotating, setIsRotating] = useState(false);

  const registerCube = useCallback((position: string) => {
    setCubes(prev => new Set(prev).add(position));
  }, []);

  const requestRotation = useCallback((position: string) => {
    // Allow rotation if no cube is currently rotating or if this cube hasn't rotated yet
    if (!isRotating && !rotatedCubes.has(position)) {
      setIsRotating(true);
      return true;
    }
    return false;
  }, [isRotating, rotatedCubes]);

  const markRotationComplete = useCallback((position: string) => {
    setRotatedCubes(prev => {
      const newRotatedCubes = new Set(prev).add(position);
      
      // If all cubes have rotated, reset the system
      if (newRotatedCubes.size === cubes.size) {
        setTimeout(() => {
          setRotatedCubes(new Set());
          setIsRotating(false);
        }, 100);
      } else {
        // Allow next cube to rotate
        setIsRotating(false);
      }
      
      return newRotatedCubes;
    });
  }, [cubes.size]);

  return (
    <CubeContext.Provider value={{ registerCube, requestRotation, markRotationComplete }}>
      {children}
    </CubeContext.Provider>
  );
}

export const useCubeContext = () => {
  const context = useContext(CubeContext);
  if (!context) throw new Error('useCubeContext must be used within a CubeProvider');
  return context;
};
