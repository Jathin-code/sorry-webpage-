import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import FloatingHearts from '@/components/floating-hearts';

export default function Home() {
  const photo1 = PlaceHolderImages.find(p => p.id === 'couple-photo');
  const photo2 = PlaceHolderImages.find(p => p.id === 'artistic-drawing');

  const message = [
    "My dear Gauri Ji,",
    "I know I made mistakes — I said things I should’ve never said. I hurt you when I should’ve protected you. I judged you when I should’ve trusted you.",
    "I’m truly sorry, Gauri Ji… from the deepest part of my heart. 🥺💔 You didn’t deserve those words, and I regret saying them more than anything.",
    "I promise, from today onwards, I’ll never speak in anger again. You deserve peace, happiness, and love that never hurts your heart.",
    "If Surya accepts you, then that’s okay — I’ll be happy knowing you found comfort. But if someday, after all this, your heart chooses me again — I’ll still be here, not to pressure you, but to love you genuinely, softly, and truly. 💖",
    "I’ll always wait for you, my dear Gauri Ji. My love for you is never-ending. Even if I’m far away, I’ll always wish you happiness in every step of your journey. 🌼",
    "Just stay strong, study well, and keep smiling. You are, and will always be, my favorite person. 🌷",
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

          <section className="space-y-12 flex flex-col items-center">
            {photo1 && (
              <div className="text-center space-y-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                <Image
                  src={photo1.imageUrl}
                  alt={photo1.description}
                  data-ai-hint={photo1.imageHint}
                  width={600}
                  height={400}
                  className="rounded-xl border-4 border-pink-200/50 shadow-2xl shadow-pink-300/50"
                  priority
                />
                <p className="text-sm italic text-[#8e24aa]/70">
                  “This moment will always be one of my favorite memories, Ji. 🌸”
                </p>
              </div>
            )}

            {photo2 && (
              <div className="text-center space-y-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '1s' }}>
                 <Image
                  src={photo2.imageUrl}
                  alt={photo2.description}
                  data-ai-hint={photo2.imageHint}
                  width={500}
                  height={350}
                  className="rounded-xl border-4 border-pink-200/50 shadow-2xl shadow-pink-300/50"
                />
                <p className="text-sm italic text-[#8e24aa]/70">
                  “Even if time changes everything, this memory stays forever. 💖”
                </p>
              </div>
            )}
          </section>

          <article className="space-y-6 text-left text-lg leading-relaxed font-light">
            {message.map((paragraph, index) => (
              <p 
                key={index} 
                className="opacity-0 animate-fade-in-up" 
                style={{ animationDelay: `${1.5 + index * 0.3}s` }}
              >
                {paragraph}
              </p>
            ))}
          </article>

          <footer className="text-center opacity-0 animate-fade-in-up" style={{ animationDelay: `${1.5 + message.length * 0.3}s` }}>
            <p className="font-headline text-4xl text-[#6a1b9a]">
              — Jathin 💫
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
