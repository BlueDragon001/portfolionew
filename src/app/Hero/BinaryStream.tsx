"use client";
import { useEffect, useState } from 'react';

export default function BinaryStream() {
  const [stream, setStream] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStream(prev => {
        const newStream = [...prev];
        if (newStream.length > 4) newStream.shift();
        newStream.push(Math.random() > 0.7 ? 1 : 0);
        return newStream;
      });
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col justify-center items-center overflow-hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 cursor-default">
      {stream.map((num, i) => (
        <div
          key={i}
          className="text-[8px] font-mono text-cyan-300/60 animate-fade-up"
          style={{
            animationDelay: `${i * 150}ms`,
            transform: `translateY(${i * 8}px)`,
          }}
        >
          {num}
        </div>
      ))}
    </div>
  );
}
