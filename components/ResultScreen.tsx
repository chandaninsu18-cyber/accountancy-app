
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Trophy, Medal, Timer, Target, CheckCircle, SkipForward } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import { GameState } from '../types';
import { QUESTIONS, GAME_DURATION } from '../constants';
import { soundManager } from '../utils/sound';

interface ResultScreenProps {
  gameState: GameState;
  onRestart: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ gameState, onRestart }) => {
  const p1Score = gameState.players[1].score;
  const p2Score = gameState.players[2].score;
  const totalQ = QUESTIONS.length;
  const attempted = gameState.currentQuestionIndex + 1; // Approximate questions seen
  const timeUsed = GAME_DURATION - gameState.timeRemaining;
  
  // Scientific Score Calculation
  // Base Score (Accuracy) + Speed Bonus (only if accuracy > 0)
  const calculatePerformance = (score: number, skipsRem: number) => {
    const skipsUsed = 1 - skipsRem;
    const realAttempts = attempted - skipsUsed;
    
    // Accuracy based on actual attempts (excluding skips)
    const accuracy = realAttempts > 0 ? (score / realAttempts) * 100 : 0;
    
    // Bonus: 1 point for every minute saved, scaled by accuracy
    const timeBonus = (gameState.timeRemaining / 60) * (accuracy / 100); 
    const finalScore = (score * 4) + Math.round(timeBonus); // Assuming 4 marks per question standard
    
    return {
        accuracy: Math.round(accuracy),
        finalScore: Math.max(0, finalScore),
        skipsUsed
    };
  };

  const p1Stats = calculatePerformance(p1Score, gameState.players[1].skipsRemaining);
  const p2Stats = calculatePerformance(p2Score, gameState.players[2].skipsRemaining);

  let winnerText = "It's a Tie!";
  let subText = "Both competitors performed equally!";
  let WinnerIcon = Medal;
  let winnerColor = "text-yellow-500";
  let winnerGradient = "from-yellow-400 to-orange-500";

  if (p1Score > p2Score) {
    winnerText = `${gameState.players[1].name} Wins!`;
    subText = "Superior Accounting Knowledge";
    WinnerIcon = Trophy;
    winnerColor = "text-indigo-600";
    winnerGradient = "from-indigo-500 to-blue-600";
  } else if (p2Score > p1Score) {
    winnerText = `${gameState.players[2].name} Wins!`;
    subText = "Superior Accounting Knowledge";
    WinnerIcon = Trophy;
    winnerColor = "text-pink-600";
    winnerGradient = "from-pink-500 to-rose-600";
  }

  useEffect(() => {
    soundManager.playWin();

    // @ts-ignore
    if (window.confetti) {
      // @ts-ignore
      window.confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
        gravity: 0.8,
        scalar: 1.2,
        colors: ['#6C5DD3', '#FF754C', '#3F8CFF', '#FF9CB4', '#FFD700']
      });
    }
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  const StatBox = ({ label, value, icon: Icon, colorClass }: any) => (
    <div className={`flex flex-col items-center p-3 rounded-2xl ${colorClass} bg-opacity-10 border border-opacity-20`}>
        <Icon size={18} className="mb-1 opacity-80" />
        <span className="text-xs font-bold uppercase opacity-60">{label}</span>
        <span className="text-lg font-black">{value}</span>
    </div>
  );

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-12">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', duration: 0.8 }}
      >
        {/* Winner Header */}
        <div className="text-center mb-8 relative z-10">
            <div className={`inline-flex p-6 rounded-full bg-gradient-to-br ${winnerGradient} shadow-2xl shadow-current mb-6`}>
                <WinnerIcon size={64} className="text-white drop-shadow-md" />
            </div>
            <h1 className={`text-5xl font-extrabold ${winnerColor} tracking-tight mb-2`}>{winnerText}</h1>
            <p className="text-gray-500 font-medium text-lg">{subText}</p>
        </div>

        <Card className="space-y-8 !p-8 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
            
            {/* Common Stats */}
            <div className="flex justify-center gap-6 pb-6 border-b border-gray-100">
                <div className="flex items-center gap-2 text-gray-500 font-medium">
                    <Timer size={20} />
                    <span>Time: {formatTime(timeUsed)}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 font-medium">
                    <Target size={20} />
                    <span>Questions Seen: {attempted}/{totalQ}</span>
                </div>
            </div>

            {/* Players Comparison Grid */}
            <div className="grid grid-cols-2 gap-4 md:gap-8">
                {/* Player 1 Stats */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">P1</div>
                        <span className="font-bold text-gray-700 truncate">{gameState.players[1].name}</span>
                    </div>
                    
                    <div className="bg-indigo-50 rounded-2xl p-5 text-center border-2 border-indigo-100 relative overflow-hidden group hover:border-indigo-200 transition-colors">
                        <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Scientific Score</div>
                        <div className="text-4xl font-black text-indigo-600">{p1Stats.finalScore}</div>
                        <div className="text-xs text-indigo-400 mt-1">out of {totalQ * 4}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                         <StatBox label="Correct" value={p1Score} icon={CheckCircle} colorClass="bg-green-500 text-green-700 border-green-500" />
                         <StatBox label="Accuracy" value={`${p1Stats.accuracy}%`} icon={Target} colorClass="bg-blue-500 text-blue-700 border-blue-500" />
                         <div className="col-span-2">
                            <StatBox label="Skips Used" value={p1Stats.skipsUsed} icon={SkipForward} colorClass="bg-gray-500 text-gray-700 border-gray-500" />
                         </div>
                    </div>
                </div>

                {/* Player 2 Stats */}
                <div className="space-y-4">
                     <div className="flex items-center justify-end gap-3 mb-2">
                        <span className="font-bold text-gray-700 truncate">{gameState.players[2].name}</span>
                        <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center text-pink-700 font-bold">P2</div>
                    </div>

                    <div className="bg-pink-50 rounded-2xl p-5 text-center border-2 border-pink-100 relative overflow-hidden group hover:border-pink-200 transition-colors">
                        <div className="text-xs font-bold text-pink-400 uppercase tracking-widest mb-1">Scientific Score</div>
                        <div className="text-4xl font-black text-pink-600">{p2Stats.finalScore}</div>
                        <div className="text-xs text-pink-400 mt-1">out of {totalQ * 4}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                         <StatBox label="Correct" value={p2Score} icon={CheckCircle} colorClass="bg-green-500 text-green-700 border-green-500" />
                         <StatBox label="Accuracy" value={`${p2Stats.accuracy}%`} icon={Target} colorClass="bg-purple-500 text-purple-700 border-purple-500" />
                         <div className="col-span-2">
                             <StatBox label="Skips Used" value={p2Stats.skipsUsed} icon={SkipForward} colorClass="bg-gray-500 text-gray-700 border-gray-500" />
                         </div>
                    </div>
                </div>
            </div>

            <Button variant="primary" fullWidth onClick={onRestart} className="mt-4 py-5 text-lg shadow-xl shadow-primary/20">
                <RotateCcw size={20} /> Play Again
            </Button>
        </Card>

        <p className="text-center text-gray-400 text-sm mt-8">
            Scores calculated based on CUET standard scoring (4 marks per correct answer) with time efficiency bonuses. Skipped questions do not affect accuracy.
        </p>
      </motion.div>
    </div>
  );
};

export default ResultScreen;
