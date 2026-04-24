import React from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface SmoothButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

export const SmoothButton = React.forwardRef<HTMLButtonElement, SmoothButtonProps>(
  ({ children, variant = 'primary', className, ...props }, ref) => {
    const baseClass = "px-6 py-3 rounded-full font-medium transition-colors duration-300 flex items-center justify-center m-1";
    
    const variants = {
      primary: "bg-foreground text-background hover:bg-black/80",
      secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
      outline: "border border-black/10 hover:border-black/30 text-foreground bg-transparent backdrop-blur-md",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseClass, variants[variant], className)}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

SmoothButton.displayName = 'SmoothButton';
