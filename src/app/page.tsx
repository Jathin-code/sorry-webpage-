import FloatingHearts from '@/components/floating-hearts';

export default function Home() {
  const message = [
    "My dearest Gauri Ji,",
    "My words were careless, like stones thrown into a calm lake, and I shattered the peace that I should have been protecting. I built walls of judgment when I should have been building a bridge of trust. For that, I am endlessly sorry.",
    "Every word I said in haste is a regret that echoes in my heart. You, who deserved only gentleness, received my storm. I am sorry, truly sorry, from the very depths of my soul. 💔",
    "I promise you this: the angry winds have passed. From this day forward, I vow to be a source of calm for you, a quiet harbor. You deserve a love that feels like sunshine, warm and life-giving, not a love that leaves you cold.",
    "I understand if your path leads you to another's warmth, even Surya's. Your happiness is the only thing that matters. But know that a part of my heart will always hold a space for you. Not with expectation, but with a quiet, patient love that is yours, should you ever seek it again. 💖",
    "My love for you isn’t a fleeting season; it is an eternal echo. No matter the distance, my sincerest wish for your happiness will follow you, like a quiet star in your sky. 🌼",
    "So please, stay strong in your spirit, find joy in your studies, and let your smile light up the world. You are, and will forever be, my most cherished person. 🌷",
  ];

  return (
    <>
      <FloatingHearts />
      <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 text-foreground overflow-x-hidden">
        <div className="w-full max-w-[600px] mx-auto space-y-12 py-16">
          <header className="text-center space-y-4">
            <h1 className="font-headline text-5xl md:text-6xl text-[#6a1b9a] animate-glow">
              🌷 From My Heart to Yours ❤️
            </h1>
            <p className="text-lg text-[#8e24aa]/80">
              A message from Jathin, for my dear Gauri Ji 💫
            </p>
          </header>

          <article className="space-y-6 text-left text-lg leading-relaxed font-light">
            {message.map((paragraph, index) => (
              <p 
                key={index} 
                className="opacity-0 animate-fade-in-up" 
                style={{ animationDelay: `${0.5 + index * 0.3}s` }}
              >
                {paragraph}
              </p>
            ))}
          </article>

          <footer className="text-center opacity-0 animate-fade-in-up" style={{ animationDelay: `${0.5 + message.length * 0.3}s` }}>
            <p className="font-headline text-4xl text-[#6a1b9a]">
              — Jathin 💫
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
