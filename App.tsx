
import React, { useState } from 'react';
import { GameState } from './types';
import { GAME_DURATION } from './constants';
import SetupScreen from './components/SetupScreen';
import GameScreen from './components/GameScreen';
import ResultScreen from './components/ResultScreen';
import Settings from './components/ui/Settings';
import { soundManager } from './utils/sound';

const App: React.FC = () => {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [gameState, setGameState] = useState<GameState>({
    status: 'setup',
    players: {
      1: { id: 1, name: 'Player 1', score: 0, avatarColor: 'indigo', skipsRemaining: 1 },
      2: { id: 2, name: 'Player 2', score: 0, avatarColor: 'pink', skipsRemaining: 1 },
    },
    currentQuestionIndex: 0,
    turn: 'player1',
    p1Answer: null,
    p2Answer: null,
    timeRemaining: GAME_DURATION,
  });

  const startGame = (p1Name: string, p2Name: string) => {
    soundManager.playStart();
    setGameState(prev => ({
      ...prev,
      status: 'playing',
      players: {
        1: { ...prev.players[1], name: p1Name },
        2: { ...prev.players[2], name: p2Name },
      },
      // Reset game specific state
      currentQuestionIndex: 0,
      turn: 'player1',
      p1Answer: null,
      p2Answer: null,
      timeRemaining: GAME_DURATION,
    }));
  };

  const endGame = () => {
    setGameState(prev => ({
      ...prev,
      status: 'finished'
    }));
  };

  const restartGame = () => {
    soundManager.playClick();
    setGameState(prev => ({
        status: 'setup',
        players: {
            1: { id: 1, name: 'Player 1', score: 0, avatarColor: 'indigo', skipsRemaining: 1 },
            2: { id: 2, name: 'Player 2', score: 0, avatarColor: 'pink', skipsRemaining: 1 },
        },
        currentQuestionIndex: 0,
        turn: 'player1',
        p1Answer: null,
        p2Answer: null,
        timeRemaining: GAME_DURATION,
    }));
  };

  return (
    <div className="min-h-screen bg-background font-sans text-gray-900 selection:bg-primary/20">
      
      <Settings soundEnabled={soundEnabled} setSoundEnabled={setSoundEnabled} />

      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-200/30 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-pink-200/20 rounded-full blur-[80px]" />
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto py-8 md:py-12 min-h-screen flex flex-col items-center justify-center relative">
        
        {gameState.status === 'setup' && (
          <SetupScreen onStart={startGame} />
        )}

        {gameState.status === 'playing' && (
          <GameScreen 
            gameState={gameState} 
            setGameState={setGameState} 
            onEndGame={endGame}
          />
        )}

        {gameState.status === 'finished' && (
          <ResultScreen 
            gameState={gameState} 
            onRestart={restartGame} 
          />
        )}

      </div>
    </div>
  );
};

export default App;
