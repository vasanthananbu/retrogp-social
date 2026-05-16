import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Reward } from '../types';
import { Trophy, Medal, Star, Target, Zap, Shield, Crown } from 'lucide-react';

interface RewardCabinetProps {
  rewards: Reward[];
  theme: 'dark' | 'light';
}

const ICON_MAP: Record<string, any> = {
  Trophy,
  Medal,
  Star,
  Target,
  Zap,
  Shield,
  Crown
};

export default function RewardCabinet({ rewards, theme }: RewardCabinetProps) {
  return (
    <div className={`mt-8 p-6 border-4 pixel-border transition-all ${
      theme === 'dark' ? 'bg-black/20 border-white/5 text-white' : 'bg-white/40 border-black/5 text-black shadow-inner'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <h2 className="text-sm font-black uppercase tracking-[0.3em]">Achievement Hall</h2>
        </div>
        <span className="text-[10px] font-mono opacity-40">{rewards.length} UNLOCKED</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {rewards.map((reward) => {
          const Icon = ICON_MAP[reward.icon] || Star;
          return (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              className={`group relative p-4 flex flex-col items-center text-center gap-2 border-2 transition-all ${
                theme === 'dark' 
                  ? 'bg-white/5 border-white/10 hover:border-yellow-500/50' 
                  : 'bg-black/5 border-black/10 hover:border-yellow-600/50 shadow-sm'
              }`}
            >
              <div className={`p-3 rounded-full mb-1 transition-transform group-hover:rotate-12 ${
                theme === 'dark' ? 'bg-white/10' : 'bg-black/10'
              }`}>
                <Icon className="w-6 h-6 text-yellow-500" />
              </div>
              <span className="text-[10px] font-black uppercase leading-tight">{reward.title}</span>
              <span className="text-[8px] opacity-40 font-bold leading-tight line-clamp-2">{reward.description}</span>
              
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                theme === 'dark' ? 'bg-yellow-500/5' : 'bg-yellow-600/5'
              }`} />
            </motion.div>
          );
        })}

        {rewards.length === 0 && (
          <div className="col-span-full py-8 flex flex-col items-center justify-center opacity-20">
             <Shield className="w-8 h-8 mb-2" />
             <span className="text-[10px] font-black uppercase tracking-widest text-center">NO AWARDS DETECTED<br/>PARTICIPATE IN EVENTS TO EARN BADGES</span>
          </div>
        )}
      </div>
    </div>
  );
}
