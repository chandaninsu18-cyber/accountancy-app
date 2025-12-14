import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = "", noPadding = false, onClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={onClick ? { scale: 1.02 } : {}}
      onClick={onClick}
      className={`
        bg-white/80 backdrop-blur-md border border-white/50
        rounded-[2rem] shadow-soft
        ${noPadding ? '' : 'p-6 sm:p-8'}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default Card;