import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Synkloom" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[color:var(--background)]">
      <Header />
      
      <main className="pt-32 pb-20 px-6">
        <div className="mx-auto max-w-4xl glass bg-white/40 border-white/60 p-10 md:p-16 rounded-[3rem] shadow-sm">
          <h1 className="font-display text-4xl md:text-5xl font-black text-[#210635] uppercase tracking-tighter mb-4">Terms of Service</h1>
          <p className="text-[10px] font-black text-[#6667AB] uppercase tracking-widest mb-10 border-b border-white/40 pb-6">Effective Date: October 2026</p>
          
          <div className="text-sm text-[#210635] leading-relaxed space-y-8">
            <section>
              <h3 className="text-[11px] font-black uppercase tracking-widest text-[#7B337E] mb-3 border-l-2 border-[#7B337E] pl-4">1. Service Acceptance</h3>
              <p className="opacity-80 pl-4">By utilizing the Synkloom infrastructure, you accept all protocols associated with digital queue management and automated service allocation.</p>
            </section>
            
            <section>
              <h3 className="text-[11px] font-black uppercase tracking-widest text-[#7B337E] mb-3 border-l-2 border-[#7B337E] pl-4">2. Prohibited Actions</h3>
              <p className="opacity-80 pl-4">Modifying the core engine, hijacking other users pods, or deploying unauthorized AI instances inside the system is strictly prohibited. Violators will face immediate banishment from the network.</p>
            </section>
            
            <section>
              <h3 className="text-[11px] font-black uppercase tracking-widest text-[#7B337E] mb-3 border-l-2 border-[#7B337E] pl-4">3. Liability</h3>
              <p className="opacity-80 pl-4">Synkloom is not liable for temporary service interruptions, hardware latency, or fluctuations in predicted wait times due to unforeseen crowd surge events.</p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
