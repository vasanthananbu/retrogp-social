import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Crown, Star, Zap, User } from 'lucide-react';
import { LeaderboardEntry } from '../types';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  theme: 'dark' | 'light';
}

const Leaderboard: React.FC<LeaderboardProps> = ({ entries, theme }) => {
  return (
    <div className={`p-4 border-4 pixel-border transition-all ${
      theme === 'dark' ? 'bg-black/40 border-white/10' : 'bg-white border-black/10 shadow-lg'
    }`}>
      <div className="flex items-center justify-between mb-4 border-b-2 pb-2 border-white/10">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-yellow-500" />
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em]">World Leaderboard</h3>
        </div>
        <span className="text-[8px] font-mono opacity-40 uppercase">Global Rankings</span>
      </div>

      <div className="flex flex-col gap-2">
        {entries.map((entry, index) => {
          const isTop3 = index < 3;
          const colors = [
            'text-yellow-400', // 1st
            'text-slate-300',  // 2nd
            'text-amber-600',  // 3rd
          ];

          return (
            <motion.div
              key={entry.userId}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center justify-between p-2 border-2 transition-all ${
                theme === 'dark' 
                  ? 'bg-white/5 border-white/5 hover:bg-white/10' 
                  : 'bg-black/5 border-black/5 hover:bg-black/10 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 flex items-center justify-center font-mono text-[10px] font-black ${
                  isTop3 ? colors[index] : 'text-gray-500'
                }`}>
                  {index === 0 ? <Crown className="w-4 h-4" /> : entry.rank}
                </div>
                
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] font-black uppercase tracking-tighter ${
                      isTop3 ? 'text-white' : (theme === 'dark' ? 'text-gray-300' : 'text-black')
                    }`}>
                      {entry.username}
                    </span>
                    {entry.wins > 30 && <Star className="w-2.5 h-2.5 text-cyan-400 fill-cyan-400" />}
                  </div>
                  <div className="flex items-center gap-2 opacity-50">
                    <span className="text-[8px] font-bold uppercase">Lvl {entry.level}</span>
                    <span className="text-[8px] font-bold uppercase">Wins {entry.wins}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1 text-cyan-500">
                  <Zap className="w-3 h-3 fill-cyan-500" />
                  <span className="text-[10px] font-black font-mono">{entry.xp.toLocaleString()}</span>
                </div>
                <span className="text-[8px] font-bold uppercase opacity-30">Total XP</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <button className={`w-full mt-4 py-2 border-2 border-dashed text-[9px] font-black uppercase transition-all ${
        theme === 'dark' ? 'border-white/10 opacity-40 hover:opacity-100' : 'border-black/10 opacity-40 hover:opacity-100'
      }`}>
        View Full Hall of Fame
      </button>
    </div>
  );
};

export default Leaderboard;
