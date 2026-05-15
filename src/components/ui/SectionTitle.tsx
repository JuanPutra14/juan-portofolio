import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/utils';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export const SectionTitle = ({ title, subtitle, centered = true, light = false }: SectionTitleProps) => {
  return (
    <motion.div 
      className={`mb-16 ${centered ? 'text-center' : ''}`}
      initial={fadeInUp.initial}
      whileInView={fadeInUp.animate}
      viewport={{ once: true }}
      transition={fadeInUp.transition}
    >
      <div className={`inline-flex items-center gap-3 mb-6 ${centered ? 'justify-center' : ''}`}>
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-crimson-500" />
        <span className="text-crimson-400 text-sm font-semibold tracking-[0.2em] uppercase">
          {subtitle || 'Section'}
        </span>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-crimson-500" />
      </div>

      <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight ${light ? 'text-white' : 'gradient-text'}`}>
        {title}
      </h2>

      <div className={`h-1 w-24 bg-gradient-to-r from-crimson-600 to-crimson-400 rounded-full mt-6 ${centered ? 'mx-auto' : ''}`} />
    </motion.div>
  );
};
