import { Leaf, ChefHat, Building2, PartyPopper, Users, Music } from 'lucide-react';
import { motion } from 'framer-motion';

export function FeaturesStrip() {
  const features = [
    { icon: <Leaf size={28} />, title: "Fresh & Natural", desc: "Surrounded by nature and fresh air" },
    { icon: <ChefHat size={28} />, title: "Premium Cuisine", desc: "Delicious & hygienic food for you" },
    { icon: <Building2 size={28} />, title: "Rooftop View", desc: "Breathtaking city view under open sky" },
    { icon: <PartyPopper size={28} />, title: "Perfect for Events", desc: "Birthday, parties & corporate events" },
    { icon: <Users size={28} />, title: "Family Friendly", desc: "A great place for family & friends" },
    { icon: <Music size={28} />, title: "Live Music", desc: "Enjoy live music every weekend" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="features" className="bg-white py-10 relative z-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="flex flex-col items-center text-center group cursor-default relative"
            >
              <div className="text-[#C8102E] mb-3 transform transition-transform group-hover:scale-110 duration-300">
                {feat.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-sm mt-2 mb-1 group-hover:text-[#C8102E] transition-colors">
                {feat.title}
              </h3>
              <p className="text-gray-500 text-xs px-2">{feat.desc}</p>
              {idx < features.length - 1 && (
                <div className="hidden lg:block absolute right-[-12px] top-1/2 -translate-y-1/2 w-px h-12 bg-gray-200"></div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
