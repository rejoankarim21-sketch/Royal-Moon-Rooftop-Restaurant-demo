import { motion } from 'framer-motion';
import { Building2, ChefHat, Leaf, PartyPopper, Music, Star } from 'lucide-react';

const features = [
  {
    icon: <Building2 size={32} />,
    title: "Rooftop Skyline",
    desc: "Breathtaking panoramic city views from every table, providing a cinematic backdrop for your evening.",
  },
  {
    icon: <ChefHat size={32} />,
    title: "Master Chefs",
    desc: "Our international culinary team boasts Michelin-trained expertise, crafting unforgettable signature dishes.",
  },
  {
    icon: <Leaf size={32} />,
    title: "Fresh Ingredients",
    desc: "Farm-to-table produce sourced fresh daily to ensure maximum flavor and uncompromising quality.",
  },
  {
    icon: <PartyPopper size={32} />,
    title: "Private Events",
    desc: "Fully customizable event packages for any occasion, from birthdays to corporate gatherings.",
  },
  {
    icon: <Music size={32} />,
    title: "Live Entertainment",
    desc: "Live music performances every Friday and Saturday to elevate the atmospheric experience.",
  },
  {
    icon: <Star size={32} />,
    title: "Premium Service",
    desc: "Dedicated, highly-trained staff ensuring flawless, personalized dining experiences for every guest.",
  },
];

export function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="why" className="py-16 md:py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">The Royal Experience</h2>
            <div className="w-16 h-1 bg-[#C8102E] mx-auto rounded-full"></div>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm transition-all duration-300 hover:border-[#C8102E]/30 hover:-translate-y-1 hover:shadow-md group text-center flex flex-col items-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#C8102E]/10 text-[#C8102E] mb-6 group-hover:bg-[#C8102E] group-hover:text-white transition-colors duration-300">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#C8102E] transition-colors">{feat.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
