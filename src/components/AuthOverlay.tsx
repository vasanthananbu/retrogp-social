import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';
import { Radio, Zap, Shield, User, Lock, Mail, ChevronRight, Terminal, Activity } from 'lucide-react';

interface AuthOverlayProps {
  onAuth: (user: UserProfile) => void;
  theme: 'dark' | 'light';
}

export default function AuthOverlay({ onAuth, theme }: AuthOverlayProps) {
  const [mode, setMode] = useState<'LOGIN' | 'SIGNUP' | 'LANDING'>('LANDING');
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleGuestEntry = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onAuth({
        id: 'guest_' + Math.random().toString(36).substr(2, 5),
        username: 'GUEST_OPERATOR',
        isGuest: true,
        joinedAt: new Date().toISOString()
      });
    }, 1500);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      onAuth({
        id: 'user_' + Math.random().toString(36).substr(2, 5),
        username: formData.username || 'RETRO_PILOT',
        email: formData.email,
        isGuest: false,
        joinedAt: new Date().toISOString()
      });
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black overflow-hidden font-mono">
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-20 transition-opacity">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,186,211,0.15)_0%,transparent_70%)] animate-pulse" />
        <div className="grid-bg h-full w-full opacity-30" />
      </div>

      <div className="crt-overlay pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="border-8 border-cyan-500 bg-black p-8 pixel-border shadow-[0_0_50px_rgba(6,182,212,0.3)]">
          
          <div className="flex flex-col items-center gap-4 mb-10 text-center">
            <motion.div
               animate={{ y: [0, -5, 0] }}
               transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
               className="p-1 border-4 border-cyan-500 rounded-none bg-cyan-500/10"
            >
              <img src="/helmet_logo.png" alt="Logo" className="w-16 h-16 pixel-render" />
            </motion.div>
            <div>
              <h1 className="text-3xl font-black italic tracking-tighter text-white">RETROGP // SOCIAL</h1>
              <div className="flex items-center justify-center gap-2 mt-1">
                 <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                 <span className="text-[10px] font-black uppercase text-cyan-500 tracking-[0.3em]">Encrypted Uplink Active</span>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isProcessing ? (
              <motion.div 
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 flex flex-col items-center gap-6"
              >
                <Activity className="w-10 h-10 text-cyan-500 animate-spin" />
                <div className="text-center">
                   <p className="text-xs font-black uppercase tracking-widest text-white mb-2">Synchronizing Bio-Data...</p>
                   <div className="w-48 h-1 bg-white/10 overflow-hidden">
                      <motion.div 
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                        className="h-full w-full bg-cyan-500"
                      />
                   </div>
                </div>
              </motion.div>
            ) : mode === 'LANDING' ? (
              <motion.div 
                key="landing"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col gap-4"
              >
                <button 
                  onClick={() => setMode('LOGIN')}
                  className="w-full p-4 border-4 border-white/10 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all flex items-center justify-between group"
                >
                  <div className="flex flex-col items-start gap-1">
                    <span className="text-sm font-black text-white uppercase">Initialize Login</span>
                    <span className="text-[9px] opacity-40 uppercase">Existing telemetry account</span>
                  </div>
                  <ChevronRight className="w-6 h-6 text-white group-hover:text-cyan-500" />
                </button>

                <button 
                  onClick={() => setMode('SIGNUP')}
                  className="w-full p-4 border-4 border-white/10 hover:border-magenta-500 hover:bg-magenta-500/10 transition-all flex items-center justify-between group"
                >
                  <div className="flex flex-col items-start gap-1">
                    <span className="text-sm font-black text-white uppercase">Register Signal</span>
                    <span className="text-[9px] opacity-40 uppercase">Create new analyst profile</span>
                  </div>
                  <ChevronRight className="w-6 h-6 text-white group-hover:text-magenta-500" />
                </button>

                <div className="h-[1px] bg-white/10 my-2" />

                <button 
                  onClick={handleGuestEntry}
                  className="w-full p-4 bg-white/5 border-2 border-dashed border-white/20 hover:border-yellow-500 hover:bg-yellow-500/10 transition-all text-center group"
                >
                  <span className="text-[10px] font-black text-white/60 group-hover:text-yellow-500 uppercase tracking-widest italic">Proceed as Guest Operator</span>
                </button>

                <div className="grid grid-cols-2 gap-3 mt-4">
                   <button 
                    type="button"
                    onClick={handleGuestEntry}
                    className="p-3 border-2 border-white/5 bg-white/5 hover:bg-[#4285F4]/20 hover:border-[#4285F4] transition-all flex items-center justify-center gap-2 group"
                   >
                      <img src="/retro_google.png" className="w-5 h-5 pixel-render" alt="Google" />
                      <span className="text-[9px] font-black text-white group-hover:text-[#4285F4] uppercase">Google</span>
                   </button>
                   <button 
                    type="button"
                    onClick={handleGuestEntry}
                    className="p-3 border-2 border-white/5 bg-white/5 hover:bg-[#1877F2]/20 hover:border-[#1877F2] transition-all flex items-center justify-center gap-2 group"
                   >
                      <img src="/retro_fb.png" className="w-5 h-5 pixel-render" alt="Facebook" />
                      <span className="text-[9px] font-black text-white group-hover:text-[#1877F2] uppercase">Facebook</span>
                   </button>
                   <button 
                    type="button"
                    onClick={handleGuestEntry}
                    className="p-3 border-2 border-white/5 bg-white/5 hover:bg-white/20 hover:border-white transition-all flex items-center justify-center gap-2 group"
                   >
                      <img src="/retro_x.png" className="w-5 h-5 pixel-render" alt="X" />
                      <span className="text-[9px] font-black text-white uppercase">X</span>
                   </button>
                   <button 
                    type="button"
                    onClick={handleGuestEntry}
                    className="p-3 border-2 border-white/5 bg-white/5 hover:bg-[#E1306C]/20 hover:border-[#E1306C] transition-all flex items-center justify-center gap-2 group"
                   >
                      <div className="w-5 h-5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 rounded-sm flex items-center justify-center border border-white/20 shadow-inner">
                         <div className="w-2 h-2 border-2 border-white rounded-full" />
                      </div>
                      <span className="text-[9px] font-black text-white group-hover:text-[#E1306C] uppercase">Instagram</span>
                   </button>
                </div>

              </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleAuthSubmit}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-2 mb-2">
                   <button 
                     type="button" 
                     onClick={() => setMode('LANDING')}
                     className="text-[10px] font-black uppercase text-cyan-500 hover:underline"
                   >
                     [Back]
                   </button>
                   <span className="text-[10px] font-black uppercase opacity-20">// {mode} MODE</span>
                </div>

                <div className="space-y-4">
                  <div className="relative group">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-cyan-500" />
                    <input 
                      type="text" 
                      required
                      placeholder="USERNAME"
                      className="w-full bg-white/5 border-2 border-white/10 p-3 pl-10 text-xs font-black uppercase outline-none focus:border-cyan-500 text-white transition-all"
                      value={formData.username}
                      onChange={e => setFormData({...formData, username: e.target.value})}
                    />
                  </div>

                  {mode === 'SIGNUP' && (
                    <div className="relative group">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-cyan-500" />
                      <input 
                        type="email" 
                        required
                        placeholder="EMAIL_ADDRESS"
                        className="w-full bg-white/5 border-2 border-white/10 p-3 pl-10 text-xs font-black uppercase outline-none focus:border-cyan-500 text-white transition-all"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  )}

                  <div className="relative group">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-cyan-500" />
                    <input 
                      type="password" 
                      required
                      placeholder="ACCESS_CODE"
                      className="w-full bg-white/5 border-2 border-white/10 p-3 pl-10 text-xs font-black uppercase outline-none focus:border-cyan-500 text-white transition-all"
                      value={formData.password}
                      onChange={e => setFormData({...formData, password: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full mt-4 p-4 bg-cyan-500 text-black font-black uppercase text-sm shadow-[4px_4px_0_rgba(255,255,255,0.2)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center justify-center gap-2"
                >
                  Confirm Authorization
                  <Terminal className="w-4 h-4" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between opacity-30 text-[8px] font-black uppercase tracking-widest">
            <span>Terminal: 808-VXP</span>
            <span>Security: LVL_4_CLEARANCE</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
