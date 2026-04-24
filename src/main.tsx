import React from "react";
import ReactDOM from "react-dom/client";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Features } from "@/components/site/Features";
import { MindMap } from "@/components/site/MindMap";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Pricing } from "@/components/site/Pricing";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Faq } from "@/components/site/Faq";
import { Cta } from "@/components/site/Cta";
import { Footer } from "@/components/site/Footer";
import { CookieBanner } from "@/components/site/CookieBanner";
import { ChatBot } from "@/components/site/ChatBot";
import "./styles.css";

function App() {
  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <CookieBanner />
      <ChatBot />
      <Header />
      <main>
        <Hero />
        <Features />
        <MindMap />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <Faq />
        <Contact />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
