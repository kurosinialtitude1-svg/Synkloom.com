import React, { useState, useEffect } from 'react';
import { Home, Bell, User, Settings, LayoutGrid, Search, ShoppingBag } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Engine', href: '#how' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-8 left-0 right-0 z-50 pointer-events-none transition-all duration-300 ${isScrolled ? 'translate-y-0 opacity-100' : 'translate-y-0 opacity-100'}`}>
      <div className="container mx-auto px-6 flex items-center justify-center">
        {/* Center Floating Navigation */}
        <nav className="pointer-events-auto hidden lg:flex items-center gap-8 glass rounded-full px-8 py-4 shadow-chrome transition-all hover:bg-white/40">
          <a href="/" className="text-[var(--foreground)] hover:scale-110 transition-transform mr-2 flex items-center justify-center">
            <Home className="size-4 fill-current" />
          </a>
          
          <div className="flex items-center gap-6 border-l border-white/30 pl-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-[10px] font-black uppercase tracking-widest text-[var(--foreground)]/70 hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </div>
        </nav>

        {/* Mobile Nav Button (Optional fallback) */}
        <nav className="pointer-events-auto lg:hidden flex items-center glass rounded-full px-6 py-3 shadow-chrome">
           <a href="/" className="text-[var(--foreground)]">
             <Home className="size-5 fill-current" />
           </a>
        </nav>
      </div>
    </header>
  );
}
