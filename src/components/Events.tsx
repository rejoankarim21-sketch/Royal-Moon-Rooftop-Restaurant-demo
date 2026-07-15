import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const events = [
  {
    type: "Birthday Celebrations",
    desc: "Make another trip around the sun unforgettable with bespoke menus, balloon décor, and dedicated service on our stunning rooftop.",
    img: "/rm-rooftop-balloon.jpg",
  },
  {
    type: "Engagement Parties",
    desc: "Pop the question or celebrate your new status under the stars. Our team sets up the perfect romantic backdrop just for you.",
    img: "/rm-rooftop-aerial.jpg",
  },
  {
    type: "Corporate Dinners",
    desc: "Impress clients or reward your team with sophisticated rooftop dining, premium menus, and seamless event coordination.",
    img: "/rm-rooftop-dining.jpg",
  },
  {
    type: "Live Music Nights",
    desc: "Enjoy live acoustic performances every weekend as our talented musicians serenade guests under a canopy of fairy lights.",
    img: "/rm-guitar-night.jpg",
  },
  {
    type: "Anniversary Night",
    desc: "Celebrate milestones with intimate candlelit seating, custom menus, and a breathtaking city panorama as your backdrop.",
    img: "/rm-live-music.jpg",
  },
];

export function Events() {
  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="events" className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">Host Your Special Moment</h2>
            <div className="w-16 h-1 bg-[#C8102E] mx-auto rounded-full"></div>
          </motion.div>
        </div>

        <div className="flex overflow-x-auto pb-8 snap-x snap-mandatory lg:grid lg:grid-cols-3 xl:grid-cols-5 gap-6 scrollbar-hide px-2">
          {events.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="min-w-[300px] w-full snap-center bg-white border border-gray-100 rounded-2xl overflow-hidden group hover:shadow-lg hover:border-[#C8102E]/20 transition-all duration-300 flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={event.img}
                  alt={event.type}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#C8102E] transition-colors">{event.type}</h3>
                <p className="text-gray-600 text-sm mb-6 flex-grow leading-relaxed">{event.desc}</p>
                <Button
                  variant="outline"
                  className="w-full border-[#C8102E] text-[#C8102E] hover:bg-[#C8102E] hover:text-white rounded-full transition-colors duration-300 bg-transparent"
                  onClick={() => scrollToSection('#contact')}
                >
                  Book This Event
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
