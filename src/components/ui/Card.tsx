import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export const Card = ({ children, className = '', hover = true, glow = false }: CardProps) => {
  return (
    <motion.div
      className={`bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 border border-white/[0.08] ${
        hover ? 'hover:border-crimson-500/40 hover:from-crimson-950/20 hover:to-crimson-950/5 transition-all duration-500' : ''
      } ${glow ? 'red-glow' : ''} ${className}`}
      whileHover={hover ? { y: -6, scale: 1.01 } : undefined}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};
