import { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Events', href: '#events' },
    { name: 'Reservation', href: '#reservations' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.substring(1));
      let current = 'home';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const glassPill: React.CSSProperties = {
    background: 'rgba(255,255,255,0.14)',
    backdropFilter: 'blur(20px) saturate(180%)',
    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
    border: '1px solid rgba(255,255,255,0.30)',
    borderRadius: '9999px',
    padding: '6px 20px',
    boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-[9999] py-3 px-6" style={{ transform: 'translateZ(0)' }}>
      <div className="flex items-center justify-between max-w-screen-2xl mx-auto relative">
        {/* Logo — Left */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}
          className="shrink-0 relative z-10"
        >
          <img src="/royal-moon-logo.png" alt="Royal Moon" className="h-16 w-auto drop-shadow-sm" />
        </a>

        {/* Center Glass Pill */}
        <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 z-0">
          <div className="flex items-center gap-2" style={glassPill}>
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <div key={link.name} className="relative">
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className={`px-3 py-1.5 text-sm rounded-full transition-colors duration-200 whitespace-nowrap block ${
                      isActive ? 'text-[#C8102E] font-semibold' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C8102E]"
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right CTA */}
        <div className="hidden md:flex shrink-0 relative z-10">
          <Button
            className="bg-[#C8102E] hover:bg-[#a00c24] text-white rounded-full px-6 py-2.5 flex items-center gap-2 shadow-md transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_15px_rgba(200,16,46,0.4)]"
            onClick={() => scrollToSection('#reservations')}
          >
            <Calendar size={16} />
            <span className="font-medium">Reserve Table</span>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 rounded-full relative z-10"
          style={glassPill}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={22} color="white" /> : <MenuIcon size={22} color="white" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden mt-2 rounded-2xl py-4 px-4 flex flex-col space-y-1 mx-4"
          style={{
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(28px) saturate(200%)',
            WebkitBackdropFilter: 'blur(28px) saturate(200%)',
            border: '1px solid rgba(255,255,255,0.35)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-base font-medium py-2.5 px-3 rounded-xl transition-colors border-b border-white/10 last:border-0 ${
                activeSection === link.href.substring(1) ? 'text-[#C8102E] bg-white/10' : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
              onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
            >
              {link.name}
            </a>
          ))}
          <Button
            className="w-full bg-[#C8102E] hover:bg-[#a00c24] text-white mt-3 rounded-full flex items-center justify-center gap-2 py-5 transition-all duration-300 hover:scale-[1.03]"
            onClick={() => scrollToSection('#reservations')}
          >
            <Calendar size={18} />
            <span>Reserve Table</span>
          </Button>
        </div>
      )}
    </nav>
  );
}
