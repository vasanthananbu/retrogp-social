import React from 'react';
import { motion } from 'motion/react';
import { Flame, Star, Trophy } from 'lucide-react';

interface StreakCounterProps {
  streak: number;
  longestStreak: number;
  theme: 'dark' | 'light';
}

export default function StreakCounter({ streak, longestStreak, theme }: StreakCounterProps) {
  const isHot = streak >= 3;
  
  return (
    <div className={`relative px-4 py-2 border-2 pixel-border flex items-center gap-4 transition-all ${
      theme === 'dark' 
        ? 'bg-black/40 border-white/10 text-white' 
        : 'bg-white/60 border-black/10 text-black shadow-sm'
    }`}>
      <div className="flex flex-col">
        <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-50">Current Streak</span>
        <div className="flex items-center gap-2">
          <span className={`text-2xl font-black italic tracking-tighter ${
            isHot ? 'text-orange-500 retro-glow-orange' : (theme === 'dark' ? 'text-white' : 'text-black')
          }`}>
            {streak}
          </span>
          {isHot && (
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
            </motion.div>
          )}
        </div>
      </div>

      <div className={`h-8 w-[1px] ${theme === 'dark' ? 'bg-white/10' : 'bg-black/10'}`} />

      <div className="flex flex-col">
        <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-50">Best Session</span>
        <div className="flex items-center gap-1.5">
          <Star className={`w-3 h-3 ${theme === 'dark' ? 'text-yellow-500' : 'text-yellow-600'}`} />
          <span className="text-sm font-black italic">{longestStreak}</span>
        </div>
      </div>

      {/* Visual Indicator of Streak Progression */}
      <div className="absolute -top-1 -right-1 flex gap-1">
        {[...Array(Math.min(5, streak))].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-1.5 h-1.5 bg-cyan-500"
          />
        ))}
      </div>
    </div>
  );
}
