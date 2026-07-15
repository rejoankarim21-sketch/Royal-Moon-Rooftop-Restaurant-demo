import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

type GalleryImage = { src: string; label: string };

const images: GalleryImage[] = [
  { src: "/rm-rooftop-aerial.jpg",    label: "Aerial View" },
  { src: "/rm-rooftop-balloon.jpg",   label: "Birthday Celebration" },
  { src: "/rm-rooftop-dining.jpg",    label: "Rooftop Dining" },
  { src: "/rm-guests-dining.jpg",     label: "Guest Dining" },
  { src: "/rm-guitar-night.jpg",      label: "Guitar Night" },
  { src: "/rm-food-khichuri.jpg",     label: "Signature Dish" },
  { src: "/rm-live-music.jpg",        label: "Live Music" },
  { src: "/rm-exterior.jpg",          label: "Restaurant Exterior" },
  { src: "/rm-indoor-event.jpg",      label: "Indoor Events" },
  { src: "/rm-iftar-menu.jpg",        label: "Iftar Special Menu" },
];

export function Gallery() {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-[#F8F8F8]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">A Visual Feast</h2>
            <div className="w-16 h-1 bg-[#C8102E] mx-auto rounded-full"></div>
          </motion.div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.1 }}
              className="relative overflow-hidden group cursor-pointer break-inside-avoid rounded-2xl shadow-sm bg-white"
              onClick={() => setLightboxImg(img.src)}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/30 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <span className="bg-white/90 text-gray-900 px-4 py-2 rounded-full text-sm font-semibold tracking-wide shadow-md translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setLightboxImg(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-[#C8102E] transition-colors p-2 bg-black/50 rounded-full"
              onClick={() => setLightboxImg(null)}
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              src={lightboxImg}
              alt="Enlarged view"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
