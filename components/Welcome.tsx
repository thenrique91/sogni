import React from 'react';
import { Moon, Star } from 'lucide-react';

interface WelcomeProps {
  onStart: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 opacity-20 animate-pulse">
        <Star size={48} className="text-gold-400" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20 animate-pulse delay-700">
        <Moon size={64} className="text-mystic-100" />
      </div>

      <div className="max-w-2xl z-10 bg-mystic-800/50 backdrop-blur-sm p-8 rounded-2xl border border-mystic-700 shadow-2xl">
        <div className="mb-6 flex justify-center">
          <div className="p-4 bg-mystic-900 rounded-full border-2 border-gold-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]">
            <Moon size={40} className="text-gold-400" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-200 mb-6">
          Cosa Cercano di Dirti i Tuoi Sogni?
        </h1>
        
        <p className="text-lg md:text-xl text-mystic-100 mb-8 font-light leading-relaxed">
          Secondo l'antica tradizione italiana, i sogni non sono mai casuali. 
          Rispondi a 10 domande per scoprire il tuo profilo onirico e sbloccare 
          la saggezza delle Nonne.
        </p>

        <button
          onClick={onStart}
          className="group relative px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-gold-500/30 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Inizia il Test
            <Star size={18} className="group-hover:rotate-180 transition-transform duration-500" />
          </span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>

        <p className="mt-6 text-sm text-mystic-500 italic">
          Oltre 15.000 persone hanno già scoperto il loro significato.
        </p>
      </div>
    </div>
  );
};

export default Welcome;