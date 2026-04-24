import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Synkloom" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[color:var(--background)]">
      <Header />
      
      <main className="pt-32 pb-20 px-6">
        <div className="mx-auto max-w-4xl glass bg-white/40 border-white/60 p-10 md:p-16 rounded-[3rem] shadow-sm">
          <h1 className="font-display text-4xl md:text-5xl font-black text-[#210635] uppercase tracking-tighter mb-4">Privacy Policy</h1>
          <p className="text-[10px] font-black text-[#6667AB] uppercase tracking-widest mb-10 border-b border-white/40 pb-6">Last Updated: October 2026</p>
          
          <div className="text-sm text-[#210635] leading-relaxed space-y-8">
            <section>
              <h3 className="text-[11px] font-black uppercase tracking-widest text-[#7B337E] mb-3 border-l-2 border-[#7B337E] pl-4">1. Data Collection</h3>
              <p className="opacity-80 pl-4">We collect queue telemetry, arrival patterns, and service duration metrics to ensure optimal flow within your branches.</p>
            </section>
            
            <section>
              <h3 className="text-[11px] font-black uppercase tracking-widest text-[#7B337E] mb-3 border-l-2 border-[#7B337E] pl-4">2. Usage & Storage</h3>
              <p className="opacity-80 pl-4">All reality streams are end-to-end encrypted and stored in decentralized nodes. We do not sell your neural data to third-party advertisers. We employ next-generation quantum-resistant cryptography to secure your biometric footprints.</p>
            </section>
            
            <section>
              <h3 className="text-[11px] font-black uppercase tracking-widest text-[#7B337E] mb-3 border-l-2 border-[#7B337E] pl-4">3. Privacy Rights</h3>
              <p className="opacity-80 pl-4">You reserve the right to request a data audit and purge all historical branch data at any time via your Synkloom dashboard. Note that purging core data is irreversible.</p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
