import { useState, useEffect } from 'react';
import { ChevronUp, Phone, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { AnimatePresence, motion } from 'framer-motion';

export function FloatingElements() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Vertical glass pill sidebar — fixed right center */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[9998] flex flex-col items-center">
        <div
          className="flex flex-col items-center gap-3 px-[10px] py-[12px] rounded-l-3xl"
          style={{
            background: 'rgba(255,255,255,0.10)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRight: 'none',
          }}
        >
          {/* Phone */}
          <motion.a
            href="tel:+15551234567"
            className="w-11 h-11 rounded-full flex items-center justify-center transition-colors"
            style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)' }}
            whileHover={{ scale: 1.12, backgroundColor: 'rgba(200,16,46,0.85)', boxShadow: '0 0 12px rgba(200,16,46,0.5)' }}
            aria-label="Call Us"
          >
            <Phone size={18} color="white" />
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/15551234567"
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 rounded-full flex items-center justify-center transition-colors"
            style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)' }}
            whileHover={{ scale: 1.12, backgroundColor: 'rgba(200,16,46,0.85)', boxShadow: '0 0 12px rgba(200,16,46,0.5)' }}
            aria-label="WhatsApp"
          >
            <FaWhatsapp size={20} color="white" />
          </motion.a>

          {/* Location */}
          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-colors"
            style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)' }}
            whileHover={{ scale: 1.12, backgroundColor: 'rgba(200,16,46,0.85)', boxShadow: '0 0 12px rgba(200,16,46,0.5)' }}
            aria-label="Location"
          >
            <MapPin size={18} color="white" />
          </motion.a>
        </div>
      </div>

      {/* Back to top */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-16 z-[9998] w-10 h-10 rounded-full bg-[#C8102E] text-white flex items-center justify-center shadow-lg hover:-translate-y-1 hover:scale-[1.03] transition-all duration-300"
            aria-label="Back to top"
          >
            <ChevronUp size={22} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
