
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertCircle, ChevronRight, CheckCircle2, Flag, SkipForward } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import { GameState } from '../types';
import { QUESTIONS, GAME_DURATION } from '../constants';
import { soundManager } from '../utils/sound';

interface GameScreenProps {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
  onEndGame: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ gameState, setGameState, onEndGame }) => {
  const [showExplanation, setShowExplanation] = useState(false);
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);
  
  const currentQ = QUESTIONS[gameState.currentQuestionIndex];

  // Timer Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setGameState(prev => {
        if (prev.timeRemaining <= 0) {
          clearInterval(timer);
          onEndGame();
          return prev;
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onEndGame, setGameState]);

  // Effect to play sound on reveal
  useEffect(() => {
    if (gameState.turn === 'reveal') {
        // Determine if anyone got it right
        const p1Correct = gameState.p1Answer !== -1 && currentQ.options[gameState.p1Answer!].correct;
        const p2Correct = gameState.p2Answer !== -1 && currentQ.options[gameState.p2Answer!].correct;

        if (p1Correct || p2Correct) {
            soundManager.playCorrect();
        } else {
            soundManager.playIncorrect();
        }
    }
  }, [gameState.turn, gameState.p1Answer, gameState.p2Answer, currentQ.options]);

  const handleOptionClick = (optionIndex: number) => {
    if (gameState.turn === 'reveal') return;
    
    soundManager.playClick();

    setGameState(prev => {
      const newState = { ...prev };
      
      if (prev.turn === 'player1') {
        newState.p1Answer = optionIndex;
        newState.turn = 'player2'; // Switch turn
      } else if (prev.turn === 'player2') {
        newState.p2Answer = optionIndex;
        newState.turn = 'reveal'; // Both answered, time to reveal
      }
      
      return newState;
    });
  };

  const handleSkip = () => {
    if (gameState.turn === 'reveal') return;

    soundManager.playPop();

    setGameState(prev => {
        const newState = { ...prev };
        const currentPlayerId = prev.turn === 'player1' ? 1 : 2;
        
        // Decrement skip count
        newState.players = {
            ...prev.players,
            [currentPlayerId]: {
                ...prev.players[currentPlayerId],
                skipsRemaining: prev.players[currentPlayerId].skipsRemaining - 1
            }
        };

        if (prev.turn === 'player1') {
            newState.p1Answer = -1; // -1 denotes skipped
            newState.turn = 'player2';
        } else if (prev.turn === 'player2') {
            newState.p2Answer = -1;
            newState.turn = 'reveal';
        }
        
        return newState;
    });
  };

  const handleNext = () => {
    soundManager.playClick();
    setGameState(prev => {
      const p1Correct = prev.p1Answer !== -1 && QUESTIONS[prev.currentQuestionIndex].options[prev.p1Answer!].correct;
      const p2Correct = prev.p2Answer !== -1 && QUESTIONS[prev.currentQuestionIndex].options[prev.p2Answer!].correct;

      const newP1Score = p1Correct ? prev.players[1].score + 1 : prev.players[1].score;
      const newP2Score = p2Correct ? prev.players[2].score + 1 : prev.players[2].score;

      if (prev.currentQuestionIndex >= QUESTIONS.length - 1) {
        onEndGame();
        return {
            ...prev,
            players: {
                1: { ...prev.players[1], score: newP1Score },
                2: { ...prev.players[2], score: newP2Score }
            }
        };
      }

      return {
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        turn: 'player1',
        p1Answer: null,
        p2Answer: null,
        players: {
          1: { ...prev.players[1], score: newP1Score },
          2: { ...prev.players[2], score: newP2Score }
        }
      };
    });
    setShowExplanation(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const getOptionStatus = (index: number) => {
    if (gameState.turn !== 'reveal') {
        return 'neutral';
    }

    const isCorrect = currentQ.options[index].correct;
    const p1Selected = gameState.p1Answer === index;
    const p2Selected = gameState.p2Answer === index;

    if (isCorrect) return 'correct';
    if (p1Selected || p2Selected) return 'incorrect';
    return 'neutral';
  };

  const timeUsedPercent = ((GAME_DURATION - gameState.timeRemaining) / GAME_DURATION) * 100;
  
  // Logic for Skip Button
  const currentPlayerId = gameState.turn === 'player1' ? 1 : 2;
  const skipsRemaining = gameState.turn !== 'reveal' ? gameState.players[currentPlayerId].skipsRemaining : 0;
  const canSkip = skipsRemaining > 0;

  return (
    <div className="w-full max-w-5xl mx-auto pb-24 px-4">
      {/* Header Stats */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6 bg-white/60 backdrop-blur-md p-4 rounded-3xl shadow-soft border border-white/50">
        
        {/* Player 1 Badge */}
        <div className={`flex items-center gap-3 transition-all duration-300 ${gameState.turn === 'player1' ? 'opacity-100 scale-105' : 'opacity-60 grayscale-[0.5]'}`}>
            <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/30">
                    P1
                </div>
                {gameState.turn === 'player1' && (
                    <motion.div 
                        layoutId="active-indicator"
                        className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full" 
                    />
                )}
            </div>
            <div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Player 1</div>
                <div className="font-bold text-gray-800">{gameState.players[1].name}</div>
                <div className="flex items-center gap-2">
                    <span className="text-indigo-600 font-black text-lg">{gameState.players[1].score} pts</span>
                    {gameState.players[1].skipsRemaining > 0 && <span className="text-[10px] bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded font-bold">1 Skip</span>}
                </div>
            </div>
        </div>

        {/* Timer Centerpiece */}
        <div className="flex flex-col items-center flex-1 mx-4">
            <div className="bg-gray-900 text-white px-5 py-2 rounded-2xl font-mono text-xl font-bold flex items-center gap-3 shadow-xl">
                <Clock size={20} className="text-secondary animate-pulse" />
                {formatTime(gameState.timeRemaining)}
            </div>
            <div className="w-32 h-1 bg-gray-200 rounded-full mt-2 overflow-hidden">
                <motion.div 
                    className="h-full bg-secondary" 
                    initial={{ width: "0%" }}
                    animate={{ width: `${timeUsedPercent}%` }}
                />
            </div>
        </div>

        {/* Player 2 Badge */}
        <div className={`flex items-center gap-3 text-right flex-row-reverse transition-all duration-300 ${gameState.turn === 'player2' ? 'opacity-100 scale-105' : 'opacity-60 grayscale-[0.5]'}`}>
            <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white font-bold shadow-lg shadow-pink-500/30">
                    P2
                </div>
                {gameState.turn === 'player2' && (
                    <motion.div 
                        layoutId="active-indicator"
                        className="absolute -bottom-1 -left-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full" 
                    />
                )}
            </div>
            <div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Player 2</div>
                <div className="font-bold text-gray-800">{gameState.players[2].name}</div>
                <div className="flex items-center gap-2 justify-end">
                    <span className="text-pink-600 font-black text-lg">{gameState.players[2].score} pts</span>
                    {gameState.players[2].skipsRemaining > 0 && <span className="text-[10px] bg-pink-100 text-pink-600 px-1.5 py-0.5 rounded font-bold">1 Skip</span>}
                </div>
            </div>
        </div>
      </div>

      {/* Progress & Submit */}
      <div className="flex justify-between items-center mb-6 px-2">
          <div className="text-sm font-bold text-gray-500">
             Question <span className="text-gray-900 text-lg">{gameState.currentQuestionIndex + 1}</span> <span className="text-gray-400">/ {QUESTIONS.length}</span>
          </div>
          <button 
            onClick={() => {
                soundManager.playClick();
                setShowConfirmFinish(true);
            }}
            className="text-sm font-bold text-gray-500 hover:text-red-500 flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-red-50 transition-colors"
          >
              <Flag size={16} /> Finish Test
          </button>
      </div>

      {/* Main Game Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Question Card */}
        <div className="lg:col-span-12">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={gameState.currentQuestionIndex}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                    <Card className="min-h-[220px] flex flex-col justify-center mb-6 relative overflow-hidden !p-8 md:!p-10">
                        {/* Status Stripe */}
                         <div className={`absolute top-0 left-0 w-2 h-full transition-colors duration-300 ${gameState.turn === 'player1' ? 'bg-indigo-500' : gameState.turn === 'player2' ? 'bg-pink-500' : 'bg-gray-300'}`}></div>
                        
                        <h2 className="text-xl md:text-3xl font-bold text-gray-800 leading-relaxed font-sans" dangerouslySetInnerHTML={{ __html: currentQ.question }}></h2>
                        
                        <div className="mt-6 flex flex-wrap items-center gap-2">
                            <span className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide transition-all ${gameState.turn === 'player1' ? 'bg-indigo-100 text-indigo-700 ring-2 ring-indigo-500/20' : 'bg-gray-100 text-gray-400'}`}>
                                {gameState.turn === 'player1' ? "Player 1's Turn" : (gameState.p1Answer !== null ? (gameState.p1Answer === -1 ? "Skipped" : "Answered") : "Waiting")}
                            </span>
                            <span className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide transition-all ${gameState.turn === 'player2' ? 'bg-pink-100 text-pink-700 ring-2 ring-pink-500/20' : 'bg-gray-100 text-gray-400'}`}>
                                {gameState.turn === 'player2' ? "Player 2's Turn" : (gameState.p2Answer !== null ? (gameState.p2Answer === -1 ? "Skipped" : "Answered") : "Waiting")}
                            </span>
                        </div>
                    </Card>

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 gap-4">
                        {currentQ.options.map((opt, idx) => {
                            const status = getOptionStatus(idx);
                            const isRevealed = gameState.turn === 'reveal';
                            
                            let btnClass = "border-2 bg-white hover:bg-soft-blue/30";
                            let textClass = "text-gray-700";
                            let letterClass = "bg-gray-100 border-gray-200 text-gray-500";
                            
                            if (isRevealed) {
                                if (status === 'correct') {
                                    btnClass = "border-green-500 bg-green-50 shadow-glow ring-1 ring-green-400";
                                    textClass = "text-green-800 font-bold";
                                    letterClass = "bg-green-500 border-green-500 text-white";
                                } else if (status === 'incorrect') {
                                    btnClass = "border-red-200 bg-red-50 opacity-60";
                                    textClass = "text-red-800";
                                    letterClass = "bg-red-100 border-red-200 text-red-500";
                                } else {
                                    btnClass = "border-gray-100 opacity-40";
                                }
                            } else {
                                // Active hover states
                                if (gameState.turn === 'player1') {
                                    btnClass += " hover:border-indigo-400 hover:shadow-lg cursor-pointer active:scale-[0.99]";
                                } else if (gameState.turn === 'player2') {
                                    btnClass += " hover:border-pink-400 hover:shadow-lg cursor-pointer active:scale-[0.99]";
                                }
                            }

                            return (
                                <motion.button
                                    key={idx}
                                    whileTap={!isRevealed ? { scale: 0.99 } : {}}
                                    onClick={() => handleOptionClick(idx)}
                                    disabled={isRevealed}
                                    className={`
                                        relative w-full p-5 rounded-2xl text-left transition-all duration-200
                                        ${btnClass}
                                    `}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-5 w-full">
                                            <div className={`
                                                w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-base font-bold border-2 transition-colors
                                                ${letterClass}
                                            `}>
                                                {String.fromCharCode(65 + idx)}
                                            </div>
                                            <span className={`text-lg leading-snug ${textClass}`}>{opt.text}</span>
                                        </div>

                                        {/* Selection Indicators (Only show in reveal) */}
                                        {isRevealed && (
                                            <div className="flex flex-col gap-1 ml-4 shrink-0">
                                                {gameState.p1Answer === idx && (
                                                    <span className="px-2 py-1 rounded-md bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-wide text-center">P1</span>
                                                )}
                                                {gameState.p2Answer === idx && (
                                                    <span className="px-2 py-1 rounded-md bg-pink-500 text-white text-[10px] font-bold uppercase tracking-wide text-center">P2</span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Skip Option */}
            {gameState.turn !== 'reveal' && (
                <div className="mt-4 flex justify-end">
                    <Button 
                        variant="ghost" 
                        disabled={!canSkip} 
                        onClick={handleSkip}
                        className={`text-sm ${canSkip ? 'text-gray-600 hover:bg-gray-200' : 'text-gray-300'}`}
                    >
                         <SkipForward size={16} /> Skip Question ({skipsRemaining} left)
                    </Button>
                </div>
            )}
        </div>

      </div>

      {/* Bottom Controls (Sticky) */}
      <AnimatePresence>
      {gameState.turn === 'reveal' && (
        <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-0 right-0 px-4 z-40 pointer-events-none"
        >
            <div className="max-w-4xl mx-auto flex gap-3 pointer-events-auto">
                <Card className="w-full !p-4 flex items-center justify-between shadow-2xl bg-white/90 backdrop-blur-xl border border-white/50">
                    <Button 
                        variant="ghost" 
                        onClick={() => {
                            soundManager.playClick();
                            setShowExplanation(true);
                        }}
                        className="text-primary hover:bg-primary/5"
                    >
                        <AlertCircle size={20} /> <span className="hidden sm:inline">Explanation</span>
                    </Button>
                    <div className="flex gap-2">
                        {/* Display Skip Status in Reveal */}
                        {(gameState.p1Answer === -1 || gameState.p2Answer === -1) && (
                            <div className="hidden sm:flex items-center gap-2 mr-4 text-xs font-bold text-gray-400 uppercase">
                                {gameState.p1Answer === -1 && <span className="bg-indigo-50 text-indigo-400 px-2 py-1 rounded">P1 Skipped</span>}
                                {gameState.p2Answer === -1 && <span className="bg-pink-50 text-pink-400 px-2 py-1 rounded">P2 Skipped</span>}
                            </div>
                        )}
                        <Button onClick={handleNext} className="px-8 shadow-xl shadow-primary/20">
                            Next Question <ChevronRight size={20} />
                        </Button>
                    </div>
                </Card>
            </div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Explanation Modal */}
      <AnimatePresence>
        {showExplanation && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm"
                onClick={() => setShowExplanation(false)}
            >
                <motion.div 
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden"
                >
                    <div className="bg-gradient-to-r from-primary to-indigo-600 p-6 flex items-center gap-3">
                        <div className="bg-white/20 p-2 rounded-full text-white">
                            <CheckCircle2 size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-white">Explanation</h3>
                    </div>
                    <div className="p-8">
                        <p className="text-gray-700 leading-relaxed text-lg">
                            {currentQ.explanation}
                        </p>
                        <Button variant="primary" fullWidth className="mt-8" onClick={() => {
                            soundManager.playClick();
                            setShowExplanation(false);
                        }}>
                            Continue
                        </Button>
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Confirm Finish Modal */}
      <AnimatePresence>
        {showConfirmFinish && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm"
                onClick={() => setShowConfirmFinish(false)}
            >
                <motion.div 
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.9 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white w-full max-w-md rounded-[2rem] shadow-2xl p-8 text-center"
                >
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
                        <Flag size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Finish Test?</h3>
                    <p className="text-gray-500 mb-8">
                        Are you sure you want to submit? Unanswered questions will not be scored.
                    </p>
                    <div className="flex gap-4">
                        <Button variant="ghost" fullWidth onClick={() => {
                            soundManager.playClick();
                            setShowConfirmFinish(false);
                        }}>
                            Cancel
                        </Button>
                        <Button variant="primary" fullWidth onClick={() => { 
                            soundManager.playPop();
                            setShowConfirmFinish(false); 
                            onEndGame(); 
                        }} className="!bg-red-500 hover:!bg-red-600 shadow-red-500/30">
                            Submit Test
                        </Button>
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default GameScreen;
