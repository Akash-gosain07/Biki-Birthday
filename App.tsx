
import React, { useState, useEffect, useRef } from 'react';
import Confetti from './components/Confetti.tsx';
import FloatingBalloons from './components/FloatingBalloons.tsx';
import GiftCard from './components/GiftCard.tsx';
import { generateBirthdayMessage } from './services/geminiService.ts';
import { BirthdayMessage } from './types.ts';

const App: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<BirthdayMessage | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const fetchGreeting = async () => {
      try {
        const res = await generateBirthdayMessage("Biksit");
        setMessage(res);
      } catch (err) {
        console.error("Failed to fetch greeting:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGreeting();
  }, []);

  const handleStart = () => {
    setHasStarted(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed (waiting for user interaction):", e));
    }
  };

  if (!hasStarted) {
    return (
      <div className="fixed inset-0 bg-slate-900 flex flex-col items-center justify-center p-6 text-center">
        <div className="animate-bounce mb-8">
          <div className="text-6xl mb-4">🎁</div>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-cursive">
          A Special Surprise Awaits Biksit!
        </h1>
        <button 
          onClick={handleStart}
          className="group relative px-8 py-4 bg-pink-600 rounded-full text-white font-bold text-xl hover:bg-pink-500 transition-all shadow-[0_0_20px_rgba(219,39,119,0.5)] active:scale-95"
        >
          <span className="relative z-10">Unwrap Surprise</span>
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-full transition-opacity" />
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen mesh-gradient text-white flex flex-col items-center py-12 px-6 relative overflow-hidden">
      <Confetti />
      <FloatingBalloons />
      
      <audio 
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
        loop 
      />

      <div className="z-20 text-center max-w-4xl mx-auto mb-16 space-y-6">
        <h1 className="text-6xl md:text-8xl font-bold font-cursive drop-shadow-lg animate-pulse">
          Happy Birthday, Biksit!
        </h1>
        
        {loading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        ) : (
          <div className="bg-black/20 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-xl space-y-6 transform hover:scale-[1.01] transition duration-500">
            <h2 className="text-2xl md:text-3xl font-semibold text-pink-300">
              {message?.title || `Happy Birthday, Biksit!`}
            </h2>
            <div className="text-xl md:text-2xl italic text-slate-100 whitespace-pre-line leading-relaxed">
              {message?.poem || "Wishing you a day filled with joy,\nAnd plenty of fun for a birthday boy!\nMay all your dreams soon come to light,\nAnd your future always stay shiny and bright!"}
            </div>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              {(message?.wishes || ["Have a blast!", "Stay awesome!", "To many more!"]).map((wish, i) => (
                <span key={i} className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium border border-white/5">
                  ✨ {wish}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="z-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full mb-16">
        {[1, 2, 3].map((i) => (
          <div key={i} className="group relative aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 transform hover:-rotate-2 transition duration-500 cursor-pointer">
            <img 
              src={`https://picsum.photos/seed/${i + 100}/600/600`} 
              alt="Memory" 
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="font-bold text-lg">Magic Moment #{i}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="z-20 w-full flex justify-center mb-12">
        <GiftCard />
      </div>

      <footer className="z-20 mt-auto text-center py-8">
        <p className="text-white/40 text-sm font-light">
          Crafted with ❤️ for Biksit's special day.
        </p>
      </footer>

      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => {
            if (audioRef.current) {
              if (audioRef.current.paused) audioRef.current.play();
              else audioRef.current.pause();
            }
          }}
          className="w-12 h-12 bg-white/20 backdrop-blur-lg border border-white/30 rounded-full flex items-center justify-center hover:bg-white/30 transition shadow-xl"
        >
          🎵
        </button>
      </div>
    </div>
  );
};

export default App;
