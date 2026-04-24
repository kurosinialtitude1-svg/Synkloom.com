import { motion } from "framer-motion";
import { ShieldCheck, Zap, Activity, Database, Cpu } from "lucide-react";

export function CommandCenterPreview() {
  return (
    <section className="relative px-6 py-20 lg:py-32 overflow-hidden bg-[#210635]/5">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Panel 1: Analytics */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-[#210635]/90 backdrop-blur-3xl text-white rounded-[3rem] p-12 shadow-2xl h-full flex flex-col border border-white/20"
          >
            <h3 className="text-[12px] font-black uppercase tracking-[0.3em] text-[#7B337E] mb-10">AI Processing</h3>
            <div className="flex-1 flex flex-col gap-10">
               <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] opacity-60">Demand Prediction</span>
                    <span className="text-xl font-black">94.2%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: "94.2%" }} className="h-full bg-gradient-to-r from-[#7B337E] to-[#6667AB]" />
                  </div>
               </div>
               <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-60">
                    <span>Demand Analytics</span>
                    <span>ACTIVE</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: "70%" }} className="h-full bg-white" />
                  </div>
               </div>
               
               <div className="mt-12 bg-black/40 rounded-3xl p-6 border border-white/5 font-mono text-[10px] text-green-400/70 overflow-hidden h-32">
                  <div className="animate-pulse opacity-50 space-y-2">
                    <div>{">"} INITIALIZING PREDICTION CORE...</div>
                    <div>{">"} PROCESSING BRANCH_ID_482...</div>
                    <div>{">"} AI CONFIDENCE: 0.9928</div>
                    <div>{">"} WAIT_TIME_CALC: 4.2MIN</div>
                    <div>{">"} SYNC COMPLETE.</div>
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Panel 2: System Health */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card bg-white/5 border-white/10 p-10 flex flex-col shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="size-12 rounded-2xl bg-[#420D4B] flex items-center justify-center text-white">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-[#210635]">System Health</h3>
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-4">
               {[
                 { icon: Zap, l: "Latency", v: "12ms" },
                 { icon: Activity, l: "Speed", v: "0.04ms" },
                 { icon: Database, l: "Data Node", v: "STABLE" },
                 { icon: Cpu, l: "CPU Load", v: "42%" }
               ].map(it => (
                 <div key={it.l} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex flex-col gap-2">
                    <it.icon size={16} className="text-[#6667AB]" />
                    <span className="text-[8px] font-black uppercase text-white/40 tracking-widest">{it.l}</span>
                    <span className="text-xs font-black text-[#210635]">{it.v}</span>
                 </div>
               ))}
            </div>

            <div className="mt-10 relative h-20 w-full overflow-hidden rounded-xl bg-black/20 border border-white/5">
              <motion.div 
                animate={{ x: [-200, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 flex items-center"
              >
                <svg width="400" height="40" viewBox="0 0 400 40">
                  <path d="M0 20 Q20 5 40 20 T80 20 T120 20 T160 20 T200 20 T240 20 T280 20 T320 20 T360 20 T400 20" stroke="#7B337E" strokeWidth="1" fill="none" />
                </svg>
              </motion.div>
            </div>
          </motion.div>

          {/* Panel 3: Quick Stats (Added to fill the 3-column grid) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card bg-white/40 border-white/60 p-10 flex flex-col shadow-xl"
          >
             <h3 className="text-[12px] font-black uppercase tracking-[0.3em] text-[#7B337E] mb-10">Real-time Metrics</h3>
             <div className="space-y-8">
                <div className="p-6 rounded-3xl bg-white/60 border border-white shadow-sm">
                   <div className="text-[10px] font-black text-[#6667AB] uppercase mb-1">Queue Throughput</div>
                   <div className="text-3xl font-black text-[#210635]">98.2<span className="text-sm ml-1">%</span></div>
                </div>
                <div className="p-6 rounded-3xl bg-[#210635] text-white shadow-xl">
                   <div className="text-[10px] font-black text-white/40 uppercase mb-1">Avg. Response</div>
                   <div className="text-3xl font-black">1.2<span className="text-sm ml-1">s</span></div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-0 right-0 size-[800px] bg-[#7B337E]/10 rounded-full blur-[140px] -z-0" />
      <div className="absolute bottom-0 left-0 size-[800px] bg-[#6667AB]/10 rounded-full blur-[140px] -z-0" />
    </section>
  );
}
