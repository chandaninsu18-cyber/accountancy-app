import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = "", 
  disabled,
  ...props 
}) => {
  
  const baseStyles = "relative font-bold rounded-2xl py-4 px-6 transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary text-white shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:bg-primary/90",
    secondary: "bg-secondary text-white shadow-lg shadow-secondary/30 hover:shadow-secondary/50 hover:bg-secondary/90",
    accent: "bg-accent text-white shadow-lg shadow-accent/30 hover:shadow-accent/50 hover:bg-accent/90",
    outline: "bg-transparent border-2 border-primary text-primary hover:bg-primary/5",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100/50 hover:text-gray-900",
  };

  return (
    <motion.button
      whileTap={!disabled ? { scale: 0.97 } : {}}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;