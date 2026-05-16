import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Post, SocialComment } from '../types';
import { MessageSquare, Heart, Share2, Shield, MoreHorizontal, User, Zap, Trophy } from 'lucide-react';

interface SocialFeedProps {
  posts: Post[];
  onLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
  theme: 'dark' | 'light';
}

export default function SocialFeed({ posts, onLike, onComment, theme }: SocialFeedProps) {
  const [commentingOn, setCommentingOn] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');

  return (
    <div className="w-full flex flex-col gap-6">
      <AnimatePresence mode="popLayout">
        {posts.map((post) => (
          <motion.div
            key={post.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`border-4 p-5 pixel-border transition-all ${
              theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/10 shadow-lg'
            }`}
          >
            {/* Post Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 border-2 rounded-none flex items-center justify-center ${
                  post.type === 'SYSTEM' ? 'bg-cyan-500 border-cyan-400' : 'bg-magenta-500 border-magenta-400'
                }`}>
                  {post.type === 'SYSTEM' ? <Shield className="w-5 h-5 text-white" /> : <User className="w-5 h-5 text-white" />}
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest leading-none">
                    {post.username || 'RETROGP_BOT_01'}
                  </h4>
                  <span className="text-[10px] opacity-40 font-bold uppercase tracking-tighter">
                    {new Date(post.timestamp).toLocaleTimeString()} // {post.type}
                  </span>
                </div>
              </div>
              <MoreHorizontal className="w-4 h-4 opacity-40" />
            </div>

            {/* Post Content */}
            <div className="mb-6">
              <p className={`text-sm font-bold uppercase leading-relaxed ${
                post.type === 'COMMENT' ? (theme === 'dark' ? 'text-white' : 'text-black') : 'text-cyan-400'
              }`}>
                {post.content}
              </p>
              
              {post.metadata?.driver_name && (
                <div className="mt-4 p-3 border-2 border-dashed border-white/10 flex items-center gap-4 bg-white/5">
                   <Zap className="w-4 h-4 text-yellow-500" />
                   <span className="text-[10px] font-black uppercase">TELEMETRY LINK: {post.metadata.driver_name} AT L{post.metadata.lap}</span>
                </div>
              )}
            </div>

            {/* Post Actions */}
            <div className={`flex items-center gap-6 pt-4 border-t-2 ${theme === 'dark' ? 'border-white/5' : 'border-black/5'}`}>
              <button 
                onClick={() => onLike(post.id)}
                className="flex items-center gap-2 group"
              >
                <Heart className={`w-4 h-4 transition-colors group-hover:text-red-500 ${post.likes > 0 ? 'fill-red-500 text-red-500' : 'opacity-40'}`} />
                <span className="text-[10px] font-black uppercase">{post.likes}</span>
              </button>
              <button 
                onClick={() => setCommentingOn(commentingOn === post.id ? null : post.id)}
                className="flex items-center gap-2 group"
              >
                <MessageSquare className="w-4 h-4 opacity-40 group-hover:text-cyan-400 transition-colors" />
                <span className="text-[10px] font-black uppercase">{post.comments.length}</span>
              </button>
              <button className="flex items-center gap-2 group ml-auto">
                <Share2 className="w-4 h-4 opacity-40 group-hover:text-magenta-400 transition-colors" />
                <span className="text-[10px] font-black uppercase hidden sm:inline">Broadcast</span>
              </button>
            </div>

            {/* Comments Section */}
            <AnimatePresence>
              {(commentingOn === post.id || post.comments.length > 0) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 flex flex-col gap-3">
                    {post.comments.map((comment) => (
                      <div key={comment.id} className={`p-3 text-[11px] font-bold uppercase transition-colors ${
                        theme === 'dark' ? 'bg-white/5' : 'bg-black/5'
                      }`}>
                        <div className="flex justify-between mb-1">
                          <span className="text-cyan-500">{comment.username}</span>
                          <span className="opacity-40 text-[9px]">{new Date(comment.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <p className="opacity-80">{comment.content}</p>
                      </div>
                    ))}
                    
                    {commentingOn === post.id && (
                      <div className="flex gap-2">
                        <input 
                          type="text"
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="TRANSMIT THOUGHTS..."
                          className={`flex-1 p-2 border-2 text-[10px] font-black uppercase transition-all outline-none ${
                            theme === 'dark' ? 'bg-black border-white/10 focus:border-cyan-500 text-white' : 'bg-white border-black/10 focus:border-cyan-600'
                          }`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && newComment.trim()) {
                              onComment(post.id, newComment);
                              setNewComment('');
                            }
                          }}
                        />
                        <button 
                          onClick={() => {
                            if (newComment.trim()) {
                              onComment(post.id, newComment);
                              setNewComment('');
                            }
                          }}
                          className="px-4 py-1.5 bg-cyan-500 text-black font-black text-[10px] uppercase shadow-[2px_2px_0_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
                        >
                          Send
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
