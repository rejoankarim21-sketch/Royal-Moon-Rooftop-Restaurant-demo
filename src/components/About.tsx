import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export function About() {
  const pills = [
    "Rooftop Dining", "Birthday Celebrations", "Corporate Events", "Live Music"
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-[#F7EFE9] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <motion.div
            className="w-full md:w-[45%] relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[4/5] relative rounded-2xl md:rounded-3xl overflow-hidden shadow-lg border border-gray-100/50">
              <img
                src="/rm-exterior.jpg"
                alt="Royal Moon Exterior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          <motion.div
            className="w-full md:w-[55%]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-[#C8102E] uppercase tracking-widest text-xs font-semibold mb-3">ABOUT US</p>
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-6 leading-tight">
              A Premium Rooftop Dining <span className="text-[#C8102E]">Experience</span>
            </h2>

            <p className="text-gray-600 text-base leading-relaxed mb-8">
              Royal Moon Rooftop Restaurant is more than just a place to eat. It is a magical experience with delicious cuisine, refreshing nature, open sky and warm hospitality to create unforgettable memories for you and your loved ones.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pills.map((pill, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#C8102E]/10 flex items-center justify-center text-[#C8102E]">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-gray-700 font-medium text-sm">{pill}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
