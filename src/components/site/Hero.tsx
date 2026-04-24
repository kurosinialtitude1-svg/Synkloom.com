import React from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, Play, SkipBack, SkipForward, Volume2, Plus, Minus, Wind, Moon, Thermometer, Sun } from 'lucide-react';
import { Link } from "@tanstack/react-router";
import podImg from '../../assets/pod_light.png';

export function Hero() {
  return (
    <section className="relative min-h-screen bg-[var(--background)] overflow-hidden flex items-center justify-center pt-24 pb-12 px-6">
      {/* Background Gradients & Creative Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[var(--gradient-bg)] opacity-50" />
        
        {/* Floating Creative Blobs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 size-[1000px] bg-[var(--chrome)]/10 blur-[160px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -120, 0],
            x: [0, -150, 0],
            y: [0, -80, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -right-1/4 size-[1000px] bg-[var(--accent)]/10 blur-[160px] rounded-full" 
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[1200px] bg-white/5 blur-[180px] rounded-full" />
      </div>

      <div className="container relative z-10 mx-auto h-full max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full items-start">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-3 space-y-6">
            {/* Efficiency Widget */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-8 rounded-[48px] space-y-8"
            >
              <h3 className="text-[var(--foreground)]/40 text-xs font-display font-bold uppercase tracking-widest">System Efficiency</h3>
              <div className="relative size-56 mx-auto flex items-center justify-center">
                <svg className="size-full rotate-[-90deg]">
                  <circle cx="112" cy="112" r="100" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-[var(--foreground)]/5" />
                  <circle cx="112" cy="112" r="100" stroke="currentColor" strokeWidth="16" fill="transparent" strokeDasharray="628" strokeDashoffset="188.4" className="text-[var(--accent)] drop-shadow-[0_0_15px_rgba(123,51,126,0.3)]" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[var(--foreground)]/40 text-[10px] uppercase tracking-[0.2em] font-bold">Optimization</span>
                  <span className="text-5xl font-display font-black text-[var(--foreground)]">98%</span>
                </div>
                <div className="absolute top-2 left-1/2 -translate-x-1/2 size-4 bg-white rounded-full shadow-xl border-2 border-[var(--accent)]/20" />
              </div>
              <div className="flex justify-center gap-4">
                {['Live', 'AI', 'Auto', 'Max'].map(label => (
                  <button key={label} className="px-3 py-2 rounded-xl bg-[var(--foreground)]/5 flex items-center justify-center text-[10px] font-black text-[var(--foreground)] hover:bg-[var(--accent)] hover:text-white transition-all uppercase tracking-tighter">{label}</button>
                ))}
              </div>
              <p className="text-center text-[10px] text-[var(--foreground)]/40 font-bold uppercase tracking-widest cursor-pointer hover:text-[var(--accent)] transition-colors">Performance Analytics</p>
            </motion.div>

            {/* Wait Time Widget */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 rounded-[48px] space-y-6"
            >
              <h3 className="text-[var(--foreground)]/40 text-xs font-display font-bold uppercase tracking-widest">Avg. Wait Time</h3>
              <div className="relative size-44 mx-auto bg-white rounded-full flex items-center justify-center shadow-[inset_0_4px_12px_rgba(33,6,53,0.05)] border-4 border-white">
                 <div className="flex flex-col items-center">
                    <span className="text-5xl font-display font-black text-[var(--foreground)]">12m</span>
                 </div>
                 <div className="absolute top-5 right-5 size-3 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <button className="flex flex-col items-center gap-3 p-4 rounded-3xl bg-white/40 hover:bg-white hover:shadow-xl transition-all group">
                  <Thermometer className="size-5 text-[var(--foreground)]/30 group-hover:text-amber-500" />
                  <span className="text-[10px] text-[var(--foreground)]/50 font-black uppercase tracking-tighter">Peak</span>
                </button>
                <button className="flex flex-col items-center gap-3 p-4 rounded-3xl bg-white/40 hover:bg-white hover:shadow-xl transition-all group">
                  <Search className="size-5 text-[var(--foreground)]/30 group-hover:text-blue-500" />
                  <span className="text-[10px] text-[var(--foreground)]/50 font-black uppercase tracking-tighter">Predict</span>
                </button>
                <button className="flex flex-col items-center gap-3 p-4 rounded-3xl bg-white/40 hover:bg-white hover:shadow-xl transition-all group">
                  <Plus className="size-5 text-[var(--foreground)]/30 group-hover:text-indigo-500" />
                  <span className="text-[10px] text-[var(--foreground)]/50 font-black uppercase tracking-tighter">New</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Middle Column: The Brand */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center py-12">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[var(--foreground)]/10 text-6xl font-display font-black tracking-[0.4em] mb-16 select-none uppercase"
            >
              Intelligence
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative w-full max-w-[700px] flex items-center justify-center"
            >
              <img 
                src={podImg} 
                alt="Synkloom System" 
                className="w-full h-auto drop-shadow-[0_45px_100px_rgba(33,6,53,0.2)] scale-110"
              />
              <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-[var(--accent)]/10 blur-[80px] rounded-full" />
            </motion.div>

            <div className="text-center mt-20 space-y-8">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-[120px] lg:text-[160px] font-display font-black text-[var(--foreground)] tracking-tighter leading-[0.85] uppercase drop-shadow-[0_10px_30px_rgba(66,13,75,0.2)] flex flex-col items-center"
              >
                <span>SYNK</span>
                <span className="text-chrome">LOOM</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="max-w-2xl mx-auto text-[var(--foreground)]/60 text-xs font-bold uppercase tracking-[0.25em] leading-loose"
              >
                Intelligent queue management and appointment scheduling. Book service slots in advance and eliminate physical queues with AI-driven predictions and real-time tracking for banks, hospitals, and offices.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="flex flex-wrap items-center justify-center gap-6 mt-12"
              >
                <Link to="/product" className="px-12 py-6 rounded-full bg-[var(--foreground)] text-[var(--background)] text-xs font-display font-black uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-2xl shadow-black/20 flex items-center justify-center">
                  Book Your Slot
                </Link>
                <button className="px-12 py-6 rounded-full border border-[var(--foreground)]/10 text-[var(--foreground)] text-xs font-display font-black uppercase tracking-[0.2em] hover:bg-[var(--foreground)]/5 transition-all flex items-center gap-3">
                  <Play className="size-4" /> Watch Demo
                </button>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Queue Status */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-8 rounded-[48px] space-y-8"
            >
              <div className="flex items-center gap-6 border-b border-[var(--foreground)]/5 pb-6">
                <button className="text-[var(--foreground)] text-xs font-black uppercase tracking-widest flex items-center gap-3">
                  <Volume2 className="size-4 fill-[var(--foreground)]" /> Live Status
                </button>
                <button className="text-[var(--foreground)]/40 text-xs font-black uppercase tracking-widest flex items-center gap-3 hover:text-[var(--accent)] transition-colors">
                  <Play className="size-4" /> History
                </button>
              </div>

              <div className="space-y-5">
                {[
                  { title: "National Bank Center", rating: "Wait: 4m", votes: "Active: 12", img: "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=120&h=80" },
                  { title: "General Hospital ER", rating: "Wait: 15m", votes: "Active: 45", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=120&h=80" },
                  { title: "Government Plaza", rating: "Wait: 8m", votes: "Active: 28", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=120&h=80" },
                  { title: "Tech Hub Office", rating: "Wait: 2m", votes: "Active: 5", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=120&h=80" },
                  { title: "Main Post Office", rating: "Wait: 6m", votes: "Active: 18", img: "https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?auto=format&fit=crop&q=80&w=120&h=80" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-5 bg-white/40 p-3 rounded-3xl hover:bg-white hover:shadow-lg transition-all cursor-pointer group border border-white/20">
                    <img src={item.img} alt="" className="size-14 rounded-2xl object-cover shadow-sm" />
                    <div>
                      <h4 className="text-xs font-black text-[var(--foreground)] mb-1">{item.title}</h4>
                      <p className="text-[10px] text-[var(--foreground)]/40 font-bold uppercase tracking-tighter">
                        <span className="text-[var(--foreground)]">{item.rating}</span> • {item.votes}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-center gap-2">
                 <div className="w-6 h-2 bg-[var(--accent)] rounded-full" />
                 <div className="w-2 h-2 bg-[var(--foreground)]/10 rounded-full" />
                 <div className="w-2 h-2 bg-[var(--foreground)]/10 rounded-full" />
                 <div className="w-2 h-2 bg-[var(--foreground)]/10 rounded-full" />
              </div>
            </motion.div>

            {/* Tracking Widget */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 rounded-[48px] space-y-6"
            >
              <div className="text-center">
                <h3 className="text-[var(--foreground)] text-sm font-black uppercase tracking-widest">Your Position: #4</h3>
                <p className="text-[10px] text-[var(--foreground)]/40 font-bold uppercase tracking-[0.2em] mt-2">National Bank Center</p>
              </div>
              
              <div className="relative h-1.5 bg-[var(--foreground)]/5 rounded-full overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-4/5 bg-[var(--accent)] rounded-full shadow-[0_0_10px_rgba(123,51,126,0.3)]" />
              </div>

              <div className="flex items-center justify-between px-6">
                <button className="text-[var(--foreground)]/20 hover:text-[var(--accent)] transition-colors"><Minus className="size-5 fill-current" /></button>
                <button className="size-14 rounded-full bg-[var(--foreground)] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-xl shadow-black/20">
                  <Play className="size-6 fill-white ml-1" />
                </button>
                <button className="text-[var(--foreground)]/20 hover:text-[var(--accent)] transition-colors"><Plus className="size-5 fill-current" /></button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}



