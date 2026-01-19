"use client";

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    // This effect runs only once on the client after mount
    const newHearts = Array.from({ length: 25 }).map(() => ({
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 10 + 15}s`, // 15 to 25s
      animationDelay: `${Math.random() * 15}s`,
      transform: `scale(${Math.random() * 0.6 + 0.4})`, // Random size
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
      {hearts.map((style, i) => (
        <Heart 
          key={i} 
          className="absolute bottom-[-10%] text-pink-300/40 animate-float-up"
          style={style}
          fill="currentColor"
        />
      ))}
    </div>
  );
}
