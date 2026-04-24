import { Monitor, Rocket, BarChart2, Shield, Zap, Globe } from "lucide-react";

const features = [
  {
    id: "01",
    title: "MULTI-BRANCH",
    desc: "Manage queue loads across 6 to 10 branches from a single unified view.",
    icon: Monitor,
    color: "from-[var(--secondary)] to-[var(--accent)]",
    shadow: "rgba(102, 103, 171, 0.4)",
  },
  {
    id: "02",
    title: "AI PREDICTOR",
    desc: "Advanced load prediction algorithm that accurately forecasts service times.",
    icon: Rocket,
    color: "from-[var(--accent)] to-[var(--primary)]",
    shadow: "rgba(123, 51, 126, 0.4)",
  },
  {
    id: "03",
    title: "DATA ANALYTICS",
    desc: "The intelligence layer that processes live demand telemetry seamlessly.",
    icon: BarChart2,
    color: "from-[var(--primary)] to-[var(--foreground)]",
    shadow: "rgba(66, 13, 75, 0.4)",
  },
  {
    id: "04",
    title: "SECURE CORE",
    desc: "Enterprise-grade encryption protecting all user data and queuing metrics.",
    icon: Shield,
    color: "from-[var(--secondary)] to-[var(--primary)]",
    shadow: "rgba(102, 103, 171, 0.4)",
  },
  {
    id: "05",
    title: "INSTANT SYNC",
    desc: "Real-time socket connections ensure zero-latency across all active nodes.",
    icon: Zap,
    color: "from-[var(--accent)] to-[var(--foreground)]",
    shadow: "rgba(123, 51, 126, 0.4)",
  },
  {
    id: "06",
    title: "GLOBAL SCALE",
    desc: "Deploy infinitely scalable cloud infrastructure optimized for heavy traffic.",
    icon: Globe,
    color: "from-[var(--secondary)] to-[var(--accent)]",
    shadow: "rgba(66, 13, 75, 0.4)",
  },
];

export function Features() {
  return (
    <section id="features" className="relative px-4 md:px-6 py-32 z-10 w-full overflow-hidden bg-[var(--background)]">
      {/* Creative Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[var(--accent)]/10 blur-[120px] rounded-full mix-blend-multiply animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-display font-black text-[var(--foreground)] opacity-[0.02] whitespace-nowrap select-none tracking-tighter">
          SYSTEMS
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl z-10 flex flex-col items-center">
        <div className="mb-24 flex flex-col items-center text-center px-4">
          <div className="inline-flex items-center justify-center rounded-full border border-[var(--accent)]/30 bg-white/40 px-5 py-2 text-[10px] font-display font-black uppercase tracking-[0.2em] text-[var(--accent)] mb-8 backdrop-blur-md shadow-sm">
            Core Architecture
          </div>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-[var(--foreground)] tracking-tighter leading-[0.85] uppercase max-w-4xl drop-shadow-[0_10px_30px_rgba(66,13,75,0.2)] flex flex-col items-center">
            <span>Designed for peak</span>
            <span className="text-chrome">efficiency</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 w-full max-w-6xl mt-10">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.id} className="relative flex justify-center items-center group">
                
                {/* The Colored Bracket / Shadow Background */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-[3rem] transform translate-x-4 translate-y-4 opacity-90 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500`}
                  style={{ 
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                    boxShadow: `0 20px 40px ${feature.shadow}`
                  }}
                />

                {/* The Main Glass Hexagon Card */}
                <div 
                  className="relative z-10 w-full aspect-[1/1.1] bg-white/40 backdrop-blur-2xl flex flex-col items-center justify-center p-10 text-center transition-transform duration-500 group-hover:-translate-y-2 group-hover:-translate-x-2"
                  style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                >
                  <div className="mb-6 text-[var(--foreground)]">
                    <Icon size={32} strokeWidth={2.5} />
                  </div>
                  
                  <h3 className="font-display text-lg font-black text-[var(--foreground)] tracking-tighter mb-4">
                    INFODATA {feature.id}
                  </h3>
                  
                  <p className="text-[11px] font-medium leading-loose text-[var(--foreground)]/70 max-w-[200px]">
                    {feature.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
