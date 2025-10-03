"use client";
import { createContext, useContext, useState, useEffect } from 'react';

type RotationType = {
  x: number;
  y: number;
};

type RotationContextType = {
  rotation: RotationType;
};

const RotationContext = createContext<RotationContextType | null>(null);

export function RotationProvider({ children }: { children: React.ReactNode }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const randAxis = Math.random() > 0.5 ? "x" : "y";
      const randDir = Math.random() > 0.5 ? 90 : -90;
      
      setRotation(prev => ({
        ...prev,
        [randAxis]: prev[randAxis] + randDir,
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <RotationContext.Provider value={{ rotation }}>
      {children}
    </RotationContext.Provider>
  );
}

export const useRotation = () => {
  const context = useContext(RotationContext);
  if (!context) throw new Error('useRotation must be used within RotationProvider');
  return context;
};
