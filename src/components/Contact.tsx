import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-[#F8F8F8]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">Find Us</h2>
            <div className="w-16 h-1 bg-[#B11226] mx-auto rounded-full"></div>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 max-w-6xl mx-auto">
          <motion.div
            className="w-full lg:w-1/2 space-y-8 bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-[#B11226]/10 text-[#B11226] flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-gray-900 font-semibold">Address</p>
                    <p className="text-gray-600 mt-1">
                      রেদওয়ানাহ টাওয়ার (লিফট-৫)<br />
                      ভুলতা, রূপগঞ্জ, নারায়ণগঞ্জ
                    </p>
                    <p className="text-gray-400 text-xs mt-1">Redwanah Tower, Lift-5, Bhulta, Rupganj, Narayanganj</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-[#B11226]/10 text-[#B11226] flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-gray-900 font-semibold">Phone</p>
                    <a href="tel:01915732929" className="text-gray-600 mt-1 hover:text-[#B11226] transition-colors block">
                      01915-732929
                    </a>
                    <a
                      href="https://wa.me/8801915732929"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#25D366] hover:underline inline-block mt-1 font-medium text-sm"
                    >
                      WhatsApp Us
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-[#B11226]/10 text-[#B11226] flex items-center justify-center shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-gray-900 font-semibold">Email</p>
                    <p className="text-gray-600 mt-1">reservations@royalmoon.com</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Opening Hours</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <div className="w-full text-sm font-medium">
                    <div className="flex justify-between border-b border-gray-100 pb-3">
                      <span className="text-gray-600">Monday – Thursday</span>
                      <span className="text-gray-900">12:00 PM – 11:00 PM</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 py-3">
                      <span className="text-gray-600">Friday – Saturday</span>
                      <span className="text-gray-900">12:00 PM – 1:00 AM</span>
                    </div>
                    <div className="flex justify-between pt-3">
                      <span className="text-gray-600">Sunday</span>
                      <span className="text-gray-900">1:00 PM – 11:00 PM</span>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Map placeholder */}
          <motion.div
            className="w-full lg:w-1/2 h-[400px] lg:h-auto rounded-3xl overflow-hidden border border-gray-200 shadow-sm relative bg-gray-100"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: 'linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div className="w-16 h-16 bg-[#B11226]/20 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-5 h-5 bg-[#B11226] rounded-full shadow-lg" />
              </div>
              <div className="bg-white px-5 py-2 rounded-full shadow-md border border-gray-200 text-center">
                <p className="text-gray-900 font-bold text-sm">Royal Moon</p>
                <p className="text-gray-400 text-xs mt-0.5">রেদওয়ানাহ টাওয়ার, ভুলতা</p>
              </div>
              <a
                href="https://maps.google.com/?q=Redwanah+Tower+Bhulta+Rupganj+Narayanganj"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-[#B11226] hover:underline font-medium"
              >
                Open in Google Maps →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
