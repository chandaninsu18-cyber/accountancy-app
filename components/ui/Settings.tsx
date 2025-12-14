
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings as SettingsIcon, Volume2, VolumeX, X } from 'lucide-react';
import Card from './Card';
import { soundManager } from '../../utils/sound';

interface SettingsProps {
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

const Settings: React.FC<SettingsProps> = ({ soundEnabled, setSoundEnabled }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    soundManager.setEnabled(newState);
    if (newState) soundManager.playClick();
  };

  return (
    <>
      <motion.button
        whileHover={{ rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => {
            soundManager.playClick();
            setIsOpen(true);
        }}
        className="fixed top-4 right-4 z-50 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-soft text-gray-600 hover:text-primary transition-colors border border-white/50"
      >
        <SettingsIcon size={24} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm"
            >
              <Card className="!p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Settings</h3>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${soundEnabled ? 'bg-primary/10 text-primary' : 'bg-gray-200 text-gray-500'}`}>
                        {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                      </div>
                      <div>
                        <div className="font-bold text-gray-700">Sound Effects</div>
                        <div className="text-xs text-gray-500">Enable in-game sounds</div>
                      </div>
                    </div>
                    
                    <button
                      onClick={toggleSound}
                      className={`
                        w-14 h-8 rounded-full transition-colors duration-300 relative
                        ${soundEnabled ? 'bg-primary' : 'bg-gray-300'}
                      `}
                    >
                      <div className={`
                        absolute top-1 w-6 h-6 bg-white rounded-full shadow-sm transition-all duration-300
                        ${soundEnabled ? 'left-7' : 'left-1'}
                      `} />
                    </button>
                  </div>
                </div>

                <div className="mt-6 text-center text-xs text-gray-400">
                  Version 1.2.0
                </div>
              </Card>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Settings;
