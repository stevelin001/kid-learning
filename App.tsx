import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { MapScreen } from './screens/MapScreen';
import { GameScreen } from './screens/GameScreen';
import { CompletionScreen } from './screens/CompletionScreen';
import { Level, GameState, MAX_HEARTS } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentLevelId: null,
    currentQuestionIndex: 0,
    hearts: MAX_HEARTS,
    xp: 0,
    streak: 1,
    completedLevels: [],
    isSessionComplete: false
  });

  const [activeLevel, setActiveLevel] = useState<Level | null>(null);

  const startLevel = (level: Level) => {
    setActiveLevel(level);
    setGameState(prev => ({
      ...prev,
      hearts: MAX_HEARTS, // Refill hearts on start for kids
      currentLevelId: level.id,
      isSessionComplete: false
    }));
  };

  const handleLevelComplete = (score: number) => {
    setGameState(prev => ({
      ...prev,
      xp: prev.xp + score,
      completedLevels: Array.from(new Set([...prev.completedLevels, activeLevel!.id])),
      isSessionComplete: true
    }));
  };

  const handleExitGame = () => {
    setActiveLevel(null);
    setGameState(prev => ({ ...prev, currentLevelId: null }));
  };

  const loseHeart = () => {
    setGameState(prev => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }));
  };

  return (
    <Layout>
      {!activeLevel && (
        <MapScreen 
          onSelectLevel={startLevel} 
          completedLevels={gameState.completedLevels}
          xp={gameState.xp}
        />
      )}

      {activeLevel && !gameState.isSessionComplete && (
        <GameScreen 
          level={activeLevel} 
          onComplete={handleLevelComplete}
          onExit={handleExitGame}
          hearts={gameState.hearts}
          onLoseHeart={loseHeart}
        />
      )}

      {activeLevel && gameState.isSessionComplete && (
        <CompletionScreen 
          score={100} // Simplified score passing
          xp={gameState.xp}
          onHome={handleExitGame}
        />
      )}
    </Layout>
  );
};

export default App;
