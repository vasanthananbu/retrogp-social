import React from 'react';
import { motion } from 'motion/react';
import { FanAlliance as FanAllianceType } from '../types';
import { Users, Target, Zap, TrendingUp, ShieldAlert } from 'lucide-react';

interface FanAllianceProps {
  alliance: FanAllianceType | undefined;
  theme: 'dark' | 'light';
}

export default function FanAlliance({ alliance, theme }: FanAllianceProps) {
  if (!alliance) return null;

  return (
    <div className={`p-6 border-4 pixel-border transition-all ${
      theme === 'dark' ? 'bg-[#1a1a1a] border-magenta-500/30' : 'bg-white border-magenta-600/30 shadow-xl'
    }`}>
      <div className="flex items-center gap-3 mb-6">
        <Users className="w-6 h-6 text-magenta-500" />
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em]">{alliance.name}</h2>
          <span className="text-[10px] font-bold opacity-40 uppercase tracking-tighter">Current Faction Alliance</span>
        </div>
        <div className="ml-auto px-2 py-1 bg-magenta-500 text-white text-[8px] font-black uppercase">
          Active: {alliance.members}
        </div>
      </div>

      <div className="space-y-6">
        {/* Progress Toward Global Goal */}
        <div className="space-y-2">
          <div className="flex justify-between items-end">
            <div className="flex items-center gap-2">
              <Target className="w-3 h-3 text-cyan-400" />
              <span className="text-[10px] font-black uppercase tracking-widest">Global Objective</span>
            </div>
            <span className="text-[10px] font-mono">{alliance.progress}%</span>
          </div>
          <p className="text-[11px] font-bold uppercase opacity-60 leading-tight mb-2">{alliance.goal}</p>
          <div className={`h-3 w-full border-2 ${theme === 'dark' ? 'bg-black border-white/10' : 'bg-gray-100 border-black/10'}`}>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${alliance.progress}%` }}
              className="h-full bg-gradient-to-r from-magenta-500 to-cyan-500 relative"
            >
              <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:10px_10px]" />
            </motion.div>
          </div>
        </div>

        {/* Active Buffs */}
        {alliance.activeBuff && (
          <div className={`p-3 border-2 border-dashed border-cyan-500/50 flex items-center gap-4 ${
            theme === 'dark' ? 'bg-cyan-500/5' : 'bg-cyan-600/5'
          }`}>
             <Zap className="w-5 h-5 text-yellow-500 animate-pulse" />
             <div>
                <span className="text-[8px] font-black uppercase text-cyan-500">Buff Active</span>
                <p className="text-[10px] font-black uppercase leading-none">{alliance.activeBuff}</p>
             </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-white/5">
           <div className="flex flex-col">
              <span className="text-[9px] font-black opacity-40 uppercase">Faction XP</span>
              <div className="flex items-center gap-2">
                 <TrendingUp className="w-3 h-3 text-green-500" />
                 <span className="text-xs font-black italic">{alliance.totalXp.toLocaleString()}</span>
              </div>
           </div>
           <div className="flex flex-col">
              <span className="text-[9px] font-black opacity-40 uppercase">Sector Rank</span>
              <div className="flex items-center gap-2">
                 <ShieldAlert className="w-3 h-3 text-red-500" />
                 <span className="text-xs font-black italic">TOP 12%</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
