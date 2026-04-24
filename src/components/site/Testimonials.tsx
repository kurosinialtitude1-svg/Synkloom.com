import { Quote, Star, Heart, MessageCircle, ThumbsUp } from "lucide-react";

const Avatar = ({ seed, className }: { seed: string, className?: string }) => (
  <img 
    src={`https://api.dicebear.com/8.x/notionists/svg?seed=${seed}&backgroundColor=f5d5e0,e2e8f0`} 
    alt="Avatar" 
    className={`object-cover bg-white ${className}`} 
  />
);

export function Testimonials() {
  return (
    <section id="testimonials" className="relative px-6 py-32 overflow-hidden">
      {/* Creative Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[40%] left-[-5%] text-[26vw] font-display font-black text-[var(--foreground)] opacity-[0.02] whitespace-nowrap select-none tracking-tighter">
          TRUST
        </div>
        <div className="absolute top-10 left-10 size-32 bg-[var(--holo-mag)]/10 blur-[60px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-10 size-[400px] bg-white/20 blur-[10px] border border-white/40 rounded-full shadow-2xl animate-[float_10s_ease-in-out_infinite] backdrop-blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl z-10">
        <div className="mb-20 flex flex-col items-center text-center">
          <div className="inline-flex items-center justify-center rounded-full border border-[var(--accent)]/30 bg-white/40 px-5 py-2 text-[10px] font-display font-black uppercase tracking-[0.2em] text-[var(--accent)] mb-8 backdrop-blur-md shadow-sm">
            Community
          </div>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-[var(--foreground)] tracking-tighter leading-[0.85] uppercase max-w-4xl drop-shadow-[0_10px_30px_rgba(66,13,75,0.2)] flex flex-col items-center">
            <span>Proven by Global</span>
            <span className="text-chrome">Leaders</span>
          </h2>
          <p className="mt-8 max-w-xl text-[11px] text-[var(--secondary)] font-black uppercase tracking-[0.25em] leading-loose opacity-60">
            Join the enterprise partners transforming service flow and operations worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 pt-10">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-14">
            
            {/* Card 1 */}
            <div className="glass rounded-[2.5rem] rounded-tl-none relative p-8 mt-4 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="absolute -left-6 -top-6">
                <Avatar seed="Victoria" className="w-16 h-16 rounded-full border-[5px] border-white/80 shadow-md" />
              </div>
              <div className="absolute right-6 -top-10 text-[color:var(--chrome-deep)] opacity-10">
                <Quote size={80} fill="currentColor" strokeWidth={0} />
              </div>
              <h4 className="font-display font-medium text-xl text-chrome-deep text-center mb-1">Victoria Linton</h4>
              <div className="flex justify-center mb-5 text-[#f59e0b]">
                <Star size={16} fill="currentColor" strokeWidth={0} />
                <Star size={16} fill="currentColor" strokeWidth={0} />
                <Star size={16} fill="currentColor" strokeWidth={0} />
                <Star size={16} fill="currentColor" strokeWidth={0} />
                <Star size={16} fill="currentColor" strokeWidth={0} />
              </div>
              <p className="text-[15px] leading-relaxed text-chrome-deep/80 text-center tracking-wide">
                Synkloom revolutionized our branch operations. We eliminated walk-in bottlenecks entirely, allowing our service staff to focus purely on the customer.
              </p>
            </div>

            {/* Card 4 (Dmitri) */}
            <div className="glass rounded-full px-10 py-8 relative pl-8 pr-24 shadow-sm hover:-translate-y-1 transition-transform">
              <p className="italic text-[15px] text-chrome-deep/80 mb-5 tracking-wide leading-relaxed">
                "Wait times dropped by 45% within the first month of deployment."
              </p>
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="text-xs font-bold text-chrome-deep uppercase tracking-widest">Dmitri Woodhouse</h4>
                  <span className="text-[10px] text-chrome-deep/60">@yournamehere</span>
                </div>
                <div className="flex text-[#f59e0b]">
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                </div>
              </div>
              <div className="absolute -right-6 top-1/2 -translate-y-1/2">
                <Avatar seed="Dmitri" className="w-20 h-20 rounded-full border-[5px] border-white/80 shadow-md" />
              </div>
            </div>

            {/* Card 6 (Hindley) */}
            <div className="glass rounded-[2rem] overflow-hidden shadow-sm hover:-translate-y-1 transition-transform mt-4">
              <div className="p-8 text-center bg-white/10">
                <h3 className="font-display text-2xl font-bold text-chrome-deep mb-3 opacity-90">Top-notch!</h3>
                <p className="text-[14px] text-chrome-deep/70 mb-5 leading-relaxed">
                  The dashboard provides unparalleled visibility into our global clinic load. An absolute game changer for wait time prediction.
                </p>
                <div className="flex items-center justify-center text-[#f59e0b] gap-1">
                  <Star fill="currentColor" size={14} strokeWidth={0}/>
                  <Star fill="currentColor" size={14} strokeWidth={0}/>
                  <Star fill="currentColor" size={14} strokeWidth={0}/>
                  <Star fill="currentColor" size={14} strokeWidth={0}/>
                  <Star fill="currentColor" size={14} strokeWidth={0}/>
                  <span className="text-chrome-deep/60 font-semibold ml-2 text-[12px]">(5.0)</span>
                </div>
              </div>
              <div className="bg-[color:var(--border)] px-6 py-4 flex items-center gap-4">
                <Avatar seed="Hindley" className="w-10 h-10 rounded-full shadow-sm" />
                <div className="text-left">
                  <div className="text-sm font-bold text-chrome-deep tracking-wider">Hindley Micawber</div>
                  <div className="text-[11px] text-chrome-deep/60">@yoursocialmedia</div>
                </div>
              </div>
            </div>

          </div>


          {/* Column 2 */}
          <div className="flex flex-col gap-14 lg:-mt-10">
            
            {/* Card 2 (Fanny Dean) */}
            <div className="glass rounded-[3rem] p-10 pt-16 relative text-center shadow-md hover:-translate-y-1 transition-transform mt-10">
              <div className="absolute left-1/2 -top-12 -translate-x-1/2">
                <div className="rounded-full border-[6px] border-[color:var(--holo-mag)] p-[2px] bg-white shadow-xl">
                  <Avatar seed="Fanny" className="w-20 h-20 rounded-full" />
                </div>
              </div>
              <h3 className="font-display font-bold text-2xl text-chrome-deep mb-3 uppercase tracking-widest">Excellent Job!</h3>
              <div className="flex justify-center mb-6 text-chrome-deep/30 items-center gap-1">
                <Star fill="currentColor" size={20} strokeWidth={0}/><Star fill="currentColor" size={20} strokeWidth={0}/><Star fill="currentColor" size={20} strokeWidth={0}/><Star fill="currentColor" size={20} strokeWidth={0}/><Star fill="currentColor" size={20} strokeWidth={0}/>
              </div>
              <p className="text-[16px] italic text-chrome-deep/70 mb-8 px-2 leading-relaxed">
                "Implementing the AI prediction engine allowed us to efficiently re-route patients and minimize idle wait times."
              </p>
              <div className="font-serif italic text-4xl text-chrome-deep/80 drop-shadow-sm pr-4">Fanny Dean</div>
            </div>

            {/* Card 7 (Testimonial Bubble) */}
            <div className="glass rounded-[2rem] rounded-bl-sm p-8 relative ml-4 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="absolute -left-10 top-6">
                <div className="w-20 h-24 rounded-full overflow-hidden border-[5px] border-white/80 bg-[color:var(--chrome)] shadow-md">
                   <Avatar seed="Catherine" className="w-full h-full scale-[1.3] pt-4" />
                </div>
              </div>
              {/* Pointer Triangle */}
              <div className="absolute -bottom-4 left-6 w-0 h-0 border-l-[16px] border-l-transparent border-t-[16px] border-t-white/30 border-r-[16px] border-r-transparent filter drop-shadow-[0_2px_4px_rgba(123,51,126,0.1)]"></div>
              
              <div className="pl-12">
                <h4 className="font-display font-bold text-[13px] tracking-widest text-chrome-deep uppercase mb-3">TESTIMONIAL</h4>
                <p className="text-[14px] text-chrome-deep/80 italic mb-5 leading-relaxed">
                  "Our customers absolutely love the real-time queue tracking app."
                </p>
                <div className="text-right text-[11px] text-[color:var(--holo-mag)] font-bold mb-4 tracking-widest">@CatherineDoe</div>
                <div className="bg-white/40 border border-white/50 w-min whitespace-nowrap ml-auto px-4 py-2 rounded-full flex gap-1 text-[#f59e0b] shadow-inner">
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                </div>
              </div>
            </div>

            {/* Extra Card 8 (Recommended Square) to balance height */}
            <div className="glass rounded-[2rem] relative overflow-hidden shadow-sm hover:-translate-y-1 transition-transform sm:hidden lg:block">
              <div className="h-32 w-full bg-[color:var(--border)] relative overflow-hidden">
                <Avatar seed="Cityscape" className="w-full h-full opacity-60 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/40" />
                <div className="absolute top-0 left-6 bg-[color:var(--cyber)] text-white px-3 py-4 rounded-b-xl flex justify-center items-center shadow-lg">
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                </div>
              </div>
              <div className="p-6 text-center bg-white/20 backdrop-blur-md">
                <h4 className="font-bold text-[13px] text-chrome-deep tracking-[0.2em] uppercase mb-2">RECOMMENDED!</h4>
                <div className="flex justify-center text-[#f59e0b] gap-1 mb-3">
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                  <Star fill="currentColor" size={12} strokeWidth={0}/>
                </div>
                <p className="text-[12px] text-chrome-deep/80 leading-relaxed font-medium">"Seamless API integration and immediate positive results."</p>
              </div>
            </div>

          </div>


          {/* Column 3 */}
          <div className="flex flex-col gap-10">
            
            {/* Card 3 (Client Review) */}
            <div className="glass rounded-[1.5rem] overflow-hidden shadow-sm hover:-translate-y-1 transition-transform">
              <div className="bg-white/50 border-b border-white/40 px-6 py-4 flex justify-between items-center backdrop-blur-xl">
                <span className="font-display font-semibold text-[15px] text-chrome-deep opacity-90">Client Review</span>
                <span className="text-[11px] font-bold tracking-wider text-[color:var(--holo-mag)]">@ArtfulWotton</span>
              </div>
              <div className="p-8 bg-white/10">
                <p className="text-[14px] text-chrome-deep/80 italic mb-6 leading-relaxed">
                  "Automating appointments through the intelligent scheduling layer saved us thousands of hours in manual load balancing."
                </p>
                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-chrome-deep/60 tracking-widest pt-2">
                  <span className="cursor-pointer hover:text-[color:var(--holo-mag)] transition-colors">Read more &rarr;</span>
                  <div className="flex gap-4 items-center">
                    <Heart size={16} className="cursor-pointer hover:fill-[color:var(--holo-mag)] transition-colors" /> 
                    <MessageCircle size={16} className="cursor-pointer hover:fill-[color:var(--chrome)] transition-colors" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 5 (Nelly Vane) */}
            <div className="glass rounded-full p-5 relative flex items-center pr-12 shadow-sm hover:-translate-y-1 transition-transform">
              <Avatar seed="Nelly" className="w-[72px] h-[72px] rounded-full border-[3px] border-white/80 object-cover shadow-sm flex-shrink-0 mr-5" />
              <div className="flex-1">
                <h4 className="font-display font-bold text-[14px] text-chrome-deep tracking-[0.15em] mb-1">NELLY VANE</h4>
                <p className="text-[11px] leading-relaxed text-chrome-deep/70 mb-3 pr-2">
                  Dynamic demand forecasting allowed us to scale counter staff perfectly with incoming traffic.
                </p>
                <div className="flex text-[#f59e0b] justify-end gap-0.5 items-center">
                  <Star fill="currentColor" size={10} strokeWidth={0}/>
                  <Star fill="currentColor" size={10} strokeWidth={0}/>
                  <Star fill="currentColor" size={10} strokeWidth={0}/>
                  <Star fill="currentColor" size={10} strokeWidth={0}/>
                  <Star fill="currentColor" size={10} strokeWidth={0}/>
                  <span className="text-chrome-deep/50 text-[9px] font-bold ml-1">(5.0)</span>
                </div>
              </div>
              <div className="absolute -right-3 -top-3 bg-[color:var(--chrome-deep)] text-[color:var(--holo-mag)] p-[10px] rounded-full border-4 border-white shadow-lg">
                <ThumbsUp size={20} strokeWidth={2.5}/>
              </div>
            </div>

            {/* Card 9 (Jane) */}
            <div className="glass rounded-[2rem] rounded-br-sm p-10 relative mb-12 shadow-sm hover:-translate-y-1 transition-transform mt-4">
              <p className="text-[17px] text-chrome-deep/80 italic mb-6 leading-relaxed tracking-wide">
                "A must-have infrastructure layer for any high-traffic service center."
              </p>
              <div className="text-right flex flex-col items-end pr-2">
                <div className="font-serif italic text-3xl text-chrome-deep tracking-wide opacity-90 pr-2">Jane</div>
                <div className="text-[11px] mt-1 font-bold tracking-widest text-[color:var(--chrome)]">@JaneProkofich</div>
              </div>
              <div className="absolute -bottom-8 right-6 text-chrome-deep/20 -scale-x-100 rotate-180 mix-blend-overlay">
                 <Quote size={80} fill="currentColor" strokeWidth={0}/>
              </div>
              {/* Pointer Triangle */}
              <div className="absolute -bottom-4 right-10 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-white/30 border-r-[0px] border-r-transparent filter drop-shadow-[2px_2px_2px_rgba(123,51,126,0.05)]"></div>
              
              <div className="absolute -bottom-8 right-24">
                <div className="w-16 h-16 rounded-full overflow-hidden border-[5px] border-white/80 bg-[color:var(--border)] shadow-md">
                  <Avatar seed="Jane" className="w-full h-full" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
