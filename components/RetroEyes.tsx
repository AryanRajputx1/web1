"use client";
import { useEffect, useState, useRef } from "react";

export default function RetroEyes() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const eyeLeft = useRef<HTMLDivElement>(null);
  const eyeRight = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const getOffset = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (!ref.current) return { x: 0, y: 0 };
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    
    const dx = mousePosition.x - cx;
    const dy = mousePosition.y - cy;
    const angle = Math.atan2(dy, dx);
    const distance = Math.min(8, Math.hypot(dx, dy) / 30); 
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
    };
  };

  const leftOffset = getOffset(eyeLeft);
  const rightOffset = getOffset(eyeRight);

  return (
    <div className="fixed top-8 right-8 z-[9999] flex gap-3 pointer-events-none opacity-80">
      {[eyeLeft, eyeRight].map((ref, i) => {
        const offset = i === 0 ? leftOffset : rightOffset;
        return (
          <div 
            key={i}
            ref={ref}
            className="w-8 h-12 bg-black/60 rounded-full flex items-center justify-center overflow-hidden border-2 border-white/10 shadow-[inset_0_4px_8px_rgba(0,0,0,0.9),0_2px_10px_rgba(255,0,119,0.15)] relative backdrop-blur-sm"
          >
            {/* The Pupil */}
            <div 
              className="w-4 h-4 bg-primary rounded-full relative shadow-[0_0_8px_rgba(255,0,119,0.6),inset_0_-2px_4px_rgba(0,0,0,0.5)] transition-transform duration-75 ease-out will-change-transform"
              style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
            >
               {/* 3D Reflection Highlight */}
               <div className="w-1.5 h-1.5 bg-white/80 rounded-full absolute top-0.5 right-0.5"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
