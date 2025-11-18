import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../constants';
import { Option } from '../types';

interface QuizProps {
  onComplete: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<'in' | 'out'>('in');

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100;

  const handleOptionSelect = (optionId: string) => {
    if (isTransitioning) return; // Prevent double clicks
    
    setSelectedOption(optionId);
    setIsTransitioning(true);
    
    // Short delay to show selection feedback, then animate out
    setTimeout(() => {
      setDirection('out');
      
      setTimeout(() => {
        if (currentIndex < QUIZ_QUESTIONS.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setSelectedOption(null);
          setDirection('in');
          setIsTransitioning(false);
        } else {
          onComplete();
        }
      }, 300); // Match CSS transition duration
    }, 350);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 max-w-3xl mx-auto relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-purple-900/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-gold-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Progress Bar */}
      <div className="w-full mb-8 max-w-xl">
        <div className="flex justify-between text-xs tracking-widest text-mystic-100 mb-3 font-medium uppercase opacity-70">
          <span>Domanda {currentIndex + 1} / {QUIZ_QUESTIONS.length}</span>
          <span>Analisi in corso...</span>
        </div>
        <div className="h-1.5 bg-mystic-900 rounded-full overflow-hidden border border-mystic-800/50">
          <div 
            className="h-full bg-gradient-to-r from-gold-600 via-gold-400 to-amber-200 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(251,191,36,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div 
        className={`w-full transition-all duration-300 transform ${
          direction === 'out' 
            ? 'opacity-0 -translate-x-4 scale-95' 
            : 'opacity-100 translate-x-0 scale-100'
        }`}
      >
        <h2 className="text-2xl md:text-4xl font-serif font-medium text-transparent bg-clip-text bg-gradient-to-r from-white to-mystic-100 mb-10 leading-snug text-center drop-shadow-sm">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3 max-w-xl mx-auto">
          {currentQuestion.options.map((option: Option) => (
            <button
              key={option.id}
              onClick={() => handleOptionSelect(option.id)}
              disabled={isTransitioning}
              className={`w-full text-left p-5 rounded-xl border transition-all duration-200 group relative overflow-hidden backdrop-blur-sm ${
                selectedOption === option.id 
                  ? 'border-gold-400 bg-gold-500/20 text-white shadow-[0_0_20px_rgba(251,191,36,0.2)] scale-[1.02]' 
                  : 'border-mystic-700/50 bg-mystic-800/40 text-mystic-100 hover:border-gold-500/30 hover:bg-mystic-800/60 hover:translate-x-1'
              }`}
            >
              <div className="flex items-center justify-between relative z-10">
                <span className="text-lg font-light tracking-wide">{option.text}</span>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors duration-300 ${
                   selectedOption === option.id ? 'border-gold-400 bg-gold-400' : 'border-mystic-600 group-hover:border-gold-400/50'
                }`}>
                  {selectedOption === option.id && <div className="w-2 h-2 bg-mystic-900 rounded-full" />}
                </div>
              </div>
              
              {/* Selection Glow Effect */}
              {selectedOption === option.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 to-transparent animate-pulse"></div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Quiz;