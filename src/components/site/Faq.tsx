import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How accurate is the AI wait-time prediction?",
    a: "Our engine uses NVIDIA-powered neural networks to analyze historical traffic patterns and live service rates, achieving up to 98% prediction accuracy even during peak hours.",
  },
  {
    q: "Can Synkloom integrate with our existing kiosks?",
    a: "Yes. Our Open API and Hardware SDK allow for seamless integration with most standard ticketing terminals and digital signage systems.",
  },
  {
    q: "Do users need to download an app to join the queue?",
    a: "No. While we offer a mobile app, users can also join queues via QR code scanning or SMS, providing a friction-free experience.",
  },
  {
    q: "How does the smart notification system work?",
    a: "Users receive automated alerts via SMS, WhatsApp, or App Push when their turn is approaching, based on their real-time position and estimated service time.",
  },
  {
    q: "What industries is Synkloom designed for?",
    a: "Synkloom is optimized for Banks, Hospitals, Government Offices, and Service Centers where crowd flow and wait-time management are critical.",
  },
  {
    q: "Does Synkloom support multi-branch management?",
    a: "Absolutely. Our Business Dashboard provides a unified 'Command Center' view where you can monitor and manage queue loads across hundreds of locations simultaneously.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative px-6 py-32 overflow-hidden">
      {/* Creative Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] right-[-10%] text-[24vw] font-display font-black text-[var(--foreground)] opacity-[0.02] whitespace-nowrap select-none tracking-tighter">
          KNOWLEDGE
        </div>
        <div className="absolute top-1/4 right-1/4 size-64 bg-white/10 blur-[1px] border border-white/20 rounded-full shadow-2xl animate-[float_8s_ease-in-out_infinite] backdrop-blur-md" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-[var(--holo-blue)]/5 blur-[120px] rounded-full mix-blend-multiply" />
      </div>

      <div className="relative mx-auto max-w-4xl z-10">
        <div className="mb-24 flex flex-col items-center text-center">
          <div className="inline-flex items-center justify-center rounded-full border border-[var(--accent)]/30 bg-white/40 px-5 py-2 text-[10px] font-display font-black uppercase tracking-[0.2em] text-[var(--accent)] mb-8 backdrop-blur-md shadow-sm">
            Knowledge
          </div>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-[var(--foreground)] tracking-tighter leading-[0.85] uppercase max-w-4xl drop-shadow-[0_10px_30px_rgba(66,13,75,0.2)] flex flex-col items-center">
            <span>Intelligence</span>
            <span className="text-chrome">Briefing</span>
          </h2>
          <p className="mt-8 max-w-xl text-[11px] text-[var(--secondary)] font-black uppercase tracking-[0.25em] leading-loose opacity-60">
            Find answers to common questions about Synkloom's queue optimization and integration protocols.
          </p>
        </div>

        <div className="glass rounded-3xl p-2 md:p-4">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-chrome-deep/10 last:border-0"
              >
                <AccordionTrigger className="px-4 py-5 text-left font-display text-sm tracking-tight text-chrome-deep hover:no-underline md:text-base">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-5 text-sm leading-relaxed text-chrome-deep/70">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
