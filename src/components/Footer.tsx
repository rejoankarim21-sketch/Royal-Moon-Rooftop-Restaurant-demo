import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from 'lucide-react';

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] border-t-4 border-[#C8102E] pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Logo & Brand */}
          <div className="lg:col-span-1">
            <img src="/royal-moon-logo.png" alt="Royal Moon" className="h-14 mb-6" />
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A luxury rooftop dining destination for romantic dinners, family celebrations, and corporate events with breathtaking skyline views.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Menu', href: '#menu' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Events', href: '#events' },
                { label: 'Testimonials', href: '#testimonials' },
              ].map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-[#C8102E] transition-colors text-sm font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="text-[#C8102E] shrink-0 mt-0.5" />
                <span>Level 32, Royal Tower<br />City Center Boulevard</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={18} className="text-[#C8102E] shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={18} className="text-[#C8102E] shrink-0" />
                <span>reservations@royalmoon.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates on exclusive events and new seasonal menus.</p>
            <form className="flex w-full" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                className="bg-white/10 border-none text-white px-4 py-2.5 w-full focus:outline-none focus:ring-1 focus:ring-[#C8102E] text-sm rounded-l-md placeholder:text-gray-500"
              />
              <button
                type="submit"
                className="bg-[#C8102E] hover:bg-[#a00c24] text-white px-5 py-2.5 font-semibold text-sm transition-colors rounded-r-md shrink-0"
              >
                Join
              </button>
            </form>

            {/* Social Media */}
            <div className="flex gap-3 mt-8">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#C8102E] transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#C8102E] transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#C8102E] transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Royal Moon Rooftop Restaurant. All rights reserved.</p>
          <p>Crafted with care for an extraordinary dining experience.</p>
        </div>
      </div>
    </footer>
  );
}
