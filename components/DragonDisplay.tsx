import React, { useState, useEffect, useRef } from 'react';
import { FloatingText } from '../types';
import { Flame } from 'lucide-react';

interface DragonDisplayProps {
  onDragonClick: (x: number, y: number) => void;
  clickDamage: number;
}

const DragonDisplay: React.FC<DragonDisplayProps> = ({ onDragonClick, clickDamage }) => {
  const [isClicked, setIsClicked] = useState(false);
  const [particles, setParticles] = useState<FloatingText[]>([]);
  const nextParticleId = useRef(0);

  const handleClick = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    // Prevent default to stop double firing on some touch devices
    // but we need to be careful with scrolling.
    
    // For this simple game, we'll use the client coordinates
    let clientX, clientY;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 100);

    // Add floating text
    const newParticle: FloatingText = {
      id: nextParticleId.current++,
      x,
      y,
      value: `+${Math.floor(clickDamage)}`,
      createdAt: Date.now()
    };

    setParticles(prev => [...prev, newParticle]);
    onDragonClick(clientX, clientY); // Pass global coords for other effects if needed
  };

  // Cleanup particles
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setParticles(prev => prev.filter(p => now - p.createdAt < 1000));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className="relative w-full h-80 md:h-96 flex items-center justify-center cursor-pointer no-select group"
      onMouseDown={(e) => handleClick(e)}
      onTouchStart={(e) => handleClick(e)}
    >
      {/* Background Glow */}
      <div className="absolute w-64 h-64 bg-dragon-accent/20 rounded-full blur-3xl group-hover:bg-dragon-accent/30 transition-all duration-300"></div>

      {/* The Dragon Representation */}
      <div 
        className={`relative transition-transform duration-100 ease-in-out ${isClicked ? 'scale-95' : 'scale-100 hover:scale-105'} animate-float`}
      >
        {/* Simple SVG Dragon */}
        <svg 
            width="200" 
            height="200" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]"
        >
            <path d="M19 15.5c0 1.5-1.5 3-3.5 3-1.5 0-2.5-1-3.5-2.5 0 0-1.5 1.5-3.5 1.5-2.5 0-3.5-2.5-3.5-5 0-3 2-4.5 3.5-5 1.5-.5 2-2 3.5-2 2 0 3 2 3.5 3 2 .5 3.5 1 3.5 3.5 0 2.5-1.5 3.5-3.5 3.5z" fill="#7f1d1d" fillOpacity="0.8" />
            <path d="M12 2v2" />
            <path d="M15 3.5l-1 1.5" />
            <path d="M9 3.5l1 1.5" />
            <path d="M16 11c1.5 0 3-.5 3-2" />
            <path d="M8 11c-1.5 0-3-.5-3-2" />
            <path d="M14 15c-.5 1-1.5 1.5-2 1.5s-1.5-.5-2-1.5" stroke="#fbbf24" strokeWidth="2" />
        </svg>
        
        {/* Eyes Glow */}
        <div className="absolute top-[45%] left-[35%] w-2 h-2 bg-yellow-400 rounded-full blur-[2px] animate-pulse-fast"></div>
        <div className="absolute top-[45%] right-[35%] w-2 h-2 bg-yellow-400 rounded-full blur-[2px] animate-pulse-fast"></div>
      </div>

      {/* Floating Damage Text */}
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute pointer-events-none text-2xl font-bold text-yellow-400 drop-shadow-md"
          style={{
            left: p.x,
            top: p.y,
            animation: 'fadeUp 1s ease-out forwards'
          }}
        >
          {p.value}
        </div>
      ))}

      {/* CSS for local animation */}
      <style>{`
        @keyframes fadeUp {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-50px) scale(1.5); }
        }
      `}</style>
    </div>
  );
};

export default DragonDisplay;
