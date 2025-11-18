import React, { useEffect, useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';

interface AnalyzingProps {
  onFinish: () => void;
}

const Analyzing: React.FC<AnalyzingProps> = ({ onFinish }) => {
  const [text, setText] = useState("Analizzando le tue risposte...");
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 40); // 4 seconds total

    const timeouts = [
      setTimeout(() => setText("Consultando gli antichi archivi..."), 1500),
      setTimeout(() => setText("Identificando i simboli ricorrenti..."), 2800),
      setTimeout(() => setText("Il tuo profilo onirico è pronto."), 3800),
      setTimeout(() => onFinish(), 4500),
    ];

    return () => {
      clearInterval(interval);
      timeouts.forEach(clearTimeout);
    };
  }, [onFinish]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-mystic-900">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-gold-500 blur-xl opacity-20 animate-pulse"></div>
        <Sparkles size={64} className="text-gold-400 animate-spin-slow relative z-10" />
      </div>

      <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4 animate-fade-in">
        {text}
      </h2>

      <div className="w-64 h-2 bg-mystic-800 rounded-full mt-4 overflow-hidden border border-mystic-700">
        <div 
          className="h-full bg-gold-500 transition-all duration-100"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
      <p className="mt-2 text-gold-400 font-mono">{percent}%</p>
    </div>
  );
};

export default Analyzing;