interface TagProps {
  text: string;
  variant?: 'primary' | 'secondary' | 'success' | 'outline';
}

export const Tag = ({ text, variant = 'primary' }: TagProps) => {
  const variants = {
    primary: 'bg-crimson-500/10 text-crimson-300 border-crimson-500/30',
    secondary: 'bg-white/5 text-gray-300 border-white/10',
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    outline: 'bg-transparent text-crimson-400 border-crimson-500/50 hover:bg-crimson-500/10',
  };

  return (
    <span className={`px-4 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-sm ${variants[variant]}`}>
      {text}
    </span>
  );
};
