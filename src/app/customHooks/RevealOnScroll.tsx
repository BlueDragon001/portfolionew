'use react'
import { useEffect, useRef, useState, ReactNode } from 'react';

const RevealOnScroll = ({ children }: { children: ReactNode }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 } // Triggrs when 10% of the component is visible
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {isVisible ? children : <div className="h-96" />} 
    </div>
  );
};

export default RevealOnScroll;