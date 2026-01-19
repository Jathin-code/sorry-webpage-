"use client";

import FloatingHearts from '@/components/floating-hearts';
import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function Home() {
  const [isRevealed, setIsRevealed] = useState(false);

  const message = [
    "My dear Gauri Ji,",
    "I know I made mistakes — I said things I should’ve never said.",
    "I hurt you when I should’ve protected you.",
    "I judged you when I should’ve trusted you.",
    "I’m truly sorry, Ji… from the deepest part of my heart. 🥺💔",
    "You didn’t deserve those words, and I regret saying them more than anything.",
    "I promise, from today onwards, I’ll never speak in anger again.",
    "You deserve peace, happiness, and love that never hurts your heart.",
    "If Surya accepts you, then that’s okay — I’ll be happy knowing you found comfort.",
    "But if someday, after all this, your heart chooses me again —",
    "I’ll still be here, not to pressure you,",
    "but to love you genuinely, softly, and truly. 💖",
    "You had done so much for me, Ji — more than I ever deserved.",
    "You cared, you stayed, and you tried… even when things weren’t easy.",
    "And for that, I’ll always be grateful to you. 🙏💫",
    "I’ll always wait for you, my dear Ji.",
    "My love for you is never-ending.",
    "Even if I’m far away, I’ll always wish you happiness in every step of your journey. 🌼",
    "I really miss you so much, Jiii 🥺😭",
    "There’s not a single day that goes by without thinking of you.",
    "But I’ve learned that real love doesn’t fade —",
    "it just grows quietly, with care, with patience, with understanding. 💞",
    "Just stay strong, study well, and keep smiling.",
    "You are, and will always be, my favorite person. 🌷",
  ];
  
  const initialDelay = 0.5;

  return (
    <>
      <FloatingHearts />
      <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 text-foreground overflow-x-hidden">
        <div className="w-full max-w-[600px] mx-auto space-y-12 py-16">
          <header className="text-center space-y-4">
            <h1 className="font-headline text-5xl md:text-6xl text-[#6a1b9a] animate-glow">
              🌷 From My Heart to Yours ❤️
            </h1>
            <p className="text-lg text-[#8e24aa]/80 opacity-0 animate-fade-in-up" style={{ animationDelay: `${initialDelay}s` }}>
              A message from Jathin, for my dear Gauri Ji 💫
            </p>
          </header>

          <div className="text-center py-8 opacity-0 animate-fade-in-up" style={{ animationDelay: `${initialDelay + 0.3}s` }}>
            {!isRevealed ? (
               <button
                onClick={() => setIsRevealed(true)}
                className="group flex items-center gap-3 mx-auto text-lg text-[#6a1b9a] hover:text-[#8e24aa] transition-colors duration-300 cursor-pointer"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">🌷</span>
                <span className="italic">Click the heart to read what my heart truly says</span>
                <Heart className="w-7 h-7 text-pink-400 group-hover:scale-125 group-hover:fill-pink-400 transition-all duration-300" />
              </button>
            ) : (
              <p 
                className="text-2xl font-headline text-[#6a1b9a] animate-fade-in-up"
              >
                “You’ll always be my favorite person, Ji — no matter what.”
              </p>
            )}
          </div>

          <article className="space-y-6 text-left text-lg leading-relaxed font-light">
            {message.map((paragraph, index) => (
              <p 
                key={index} 
                className="opacity-0 animate-fade-in-up" 
                style={{ animationDelay: `${initialDelay + 0.8 + index * 0.3}s` }}
              >
                {paragraph}
              </p>
            ))}
          </article>

          <footer className="text-center space-y-4 opacity-0 animate-fade-in-up" style={{ animationDelay: `${initialDelay + 0.8 + message.length * 0.3}s` }}>
            <p className="font-headline text-4xl text-[#6a1b9a]">
              — Jathin 💫
            </p>
            <p className="text-lg text-[#8e24aa]/80 italic">
              💞 If you smiled even once while reading this, then my heart can rest tonight.
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
