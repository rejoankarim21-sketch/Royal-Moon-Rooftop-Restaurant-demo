import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah M. (Birthday)",
    text: "Royal Moon made my 30th birthday absolutely magical. The rooftop view at night, the exceptional food and personalized service — it was beyond anything I imagined.",
    rating: 5,
  },
  {
    name: "James & Lisa T. (Anniversary)",
    text: "We celebrated our 10th anniversary here and it was breathtaking. The skyline view, candlelit ambiance, and the incredible food... perfection.",
    rating: 5,
  },
  {
    name: "David Chen (Corporate)",
    text: "Hosted our team dinner at Royal Moon — impeccable service, stunning venue, outstanding food. Every client was impressed.",
    rating: 5,
  },
  {
    name: "Aisha K. (Engagement)",
    text: "He proposed at Royal Moon under the stars. The staff helped set up everything perfectly. The most beautiful night of our lives.",
    rating: 5,
  },
  {
    name: "Michael R. (Family)",
    text: "Brought the whole family — 12 people, three generations. Everyone loved it. World-class food and service.",
    rating: 5,
  },
  {
    name: "Priya S. (Date Night)",
    text: "Hands down the most romantic restaurant in the city. The rooftop setting, cocktails, desserts... our new favourite date spot.",
    rating: 5,
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-[#F8F8F8] relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">What Our Guests Say</h2>
            <div className="w-16 h-1 bg-[#C8102E] mx-auto rounded-full"></div>
          </motion.div>
        </div>

        <div
          className="max-w-4xl mx-auto h-[320px] md:h-[280px] relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 bg-white p-8 md:p-12 rounded-3xl border border-gray-100 flex flex-col items-center justify-center text-center shadow-sm"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="fill-[#C8102E] text-[#C8102E] w-5 h-5" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-gray-700 italic mb-8 font-serif leading-relaxed px-4">
                "{testimonials[currentIndex].text}"
              </p>
              <h4 className="text-gray-900 font-bold uppercase text-sm tracking-wider">
                — {testimonials[currentIndex].name}
              </h4>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'bg-[#C8102E] w-6' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
