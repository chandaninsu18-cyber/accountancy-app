import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserCircle2, ChevronRight } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';

interface SetupScreenProps {
  onStart: (p1Name: string, p2Name: string) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onStart }) => {
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');

  const handleStart = () => {
    onStart(p1 || 'Player 1', p2 || 'Player 2');
  };

  return (
    <div className="w-full max-w-md mx-auto px-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-lg mb-4">
            <span className="text-4xl">⚔️</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Accountancy Battle</h1>
          <p className="text-gray-500">Challenge your friend in an epic duel of concepts.</p>
        </div>

        <Card className="space-y-6">
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400">
                <UserCircle2 size={24} />
              </div>
              <input
                type="text"
                placeholder="Player 1 Name"
                value={p1}
                onChange={(e) => setP1(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-soft-purple/50 border-2 border-transparent focus:border-primary rounded-2xl outline-none text-gray-700 placeholder-gray-400 transition-all font-semibold group-hover:bg-soft-purple"
              />
            </div>

            <div className="relative flex items-center justify-center">
              <div className="h-px bg-gray-200 w-full"></div>
              <span className="absolute bg-white px-3 text-gray-400 text-sm font-medium">VS</span>
            </div>

            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400">
                <UserCircle2 size={24} />
              </div>
              <input
                type="text"
                placeholder="Player 2 Name"
                value={p2}
                onChange={(e) => setP2(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-pink-50/50 border-2 border-transparent focus:border-pink-400 rounded-2xl outline-none text-gray-700 placeholder-gray-400 transition-all font-semibold group-hover:bg-pink-50"
              />
            </div>
          </div>

          <Button 
            variant="primary" 
            fullWidth 
            onClick={handleStart}
            className="mt-8 !bg-gradient-to-r from-indigo-500 to-purple-600"
          >
            Start Battle <ChevronRight size={18} />
          </Button>
        </Card>
      </motion.div>
    </div>
  );
};

export default SetupScreen;