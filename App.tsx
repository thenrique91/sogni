import React, { useState } from 'react';
import Welcome from './components/Welcome';
import Quiz from './components/Quiz';
import Analyzing from './components/Analyzing';
import SalesPage from './components/SalesPage';
import { AppState } from './types';

const App: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>(AppState.WELCOME);

  const handleStart = () => {
    setCurrentState(AppState.QUIZ);
  };

  const handleQuizComplete = () => {
    setCurrentState(AppState.ANALYZING);
  };

  const handleAnalysisComplete = () => {
    setCurrentState(AppState.SALES);
  };

  return (
    <main className="antialiased">
      {currentState === AppState.WELCOME && (
        <Welcome onStart={handleStart} />
      )}
      
      {currentState === AppState.QUIZ && (
        <Quiz onComplete={handleQuizComplete} />
      )}

      {currentState === AppState.ANALYZING && (
        <Analyzing onFinish={handleAnalysisComplete} />
      )}

      {currentState === AppState.SALES && (
        <SalesPage />
      )}
    </main>
  );
};

export default App;