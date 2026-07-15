import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

type Package = {
  num: number;
  numBN: string;
  price: string;
  items: string[];
  imgSeed: string;
  highlight?: boolean;
};

export function PackagesSection() {
  const packages: Package[] = [
    {
      num: 1,
      numBN: "১",
      price: "৳৮৯০ জনপ্রতি",
      imgSeed: "polao-rui",
      items: [
        "পোলাও",
        "রুপচাঁদা ফ্রাই",
        "মুরগি রোস্ট",
        "গরু রেজালা",
        "বোরহানি",
        "সালাদ",
        "দই",
        "পানি",
      ],
    },
    {
      num: 2,
      numBN: "২",
      price: "৳৮০০ জনপ্রতি",
      imgSeed: "polao-chicken",
      highlight: true,
      items: [
        "পোলাও",
        "মুরগি রোস্ট",
        "মুরগি ফ্রাই",
        "গরু রেজালা",
        "বোরহানি",
        "সালাদ",
        "জর্দা",
        "পানি",
      ],
    },
    {
      num: 3,
      numBN: "৩",
      price: "৳৯০০ জনপ্রতি",
      imgSeed: "kachi-roast",
      items: [
        "কাচি",
        "মুরগি রোস্ট",
        "জালি কাবাব",
        "চাটনি",
        "বোরহানি",
        "সালাদ",
        "ফিরনী",
        "পানি",
      ],
    },
    {
      num: 4,
      numBN: "৪",
      price: "৳৯০০ জনপ্রতি",
      imgSeed: "polao-beef",
      items: [
        "পোলাও",
        "মুরগি রোস্ট",
        "মুরগি ফ্রাই",
        "গরুর টিক্কা",
        "গরুর কালিয়া",
        "চিকেন ভেজিটেবল",
        "বোরহানি",
        "ফিরনী",
        "পানি",
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 relative overflow-hidden" style={{ background: '#FAFAFA' }}>
      <div className="container mx-auto px-4 md:px-6">

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#B11226] uppercase tracking-widest text-xs font-semibold mb-2">
              বিয়ে ও অন্যান্য অনুষ্ঠান
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 leading-tight">
              Event Packages
            </h2>
          </motion.div>

          <motion.a
            href="#reservations"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#reservations')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-[#B11226] font-medium flex items-center gap-1.5 text-sm hover:gap-2.5 transition-all"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Book an Event <ArrowRight size={15} />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative flex flex-col h-full group"
              style={{
                background: pkg.highlight
                  ? 'linear-gradient(160deg, #B11226 0%, #8b0c1e 100%)'
                  : '#FFFFFF',
                borderRadius: 22,
                border: pkg.highlight ? 'none' : '1px solid #ECECEC',
                boxShadow: pkg.highlight
                  ? '0 12px 40px rgba(177,18,38,0.30)'
                  : '0 2px 14px rgba(0,0,0,0.05)',
                padding: '28px 24px 24px',
                transition: 'all 0.28s ease',
              }}
              onMouseEnter={(e) => {
                if (!pkg.highlight) {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow = '0 12px 36px rgba(177,18,38,0.14)';
                  el.style.border = '1px solid rgba(177,18,38,0.30)';
                  el.style.transform = 'translateY(-6px)';
                }
              }}
              onMouseLeave={(e) => {
                if (!pkg.highlight) {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow = '0 2px 14px rgba(0,0,0,0.05)';
                  el.style.border = '1px solid #ECECEC';
                  el.style.transform = 'translateY(0)';
                }
              }}
            >
              {/* Number badge */}
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  background: pkg.highlight ? 'rgba(255,255,255,0.18)' : '#B11226',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: '1rem',
                }}
              >
                {pkg.numBN}
              </div>

              {/* Food image */}
              <div className="flex justify-center mb-6 mt-3">
                <div
                  style={{
                    width: 92,
                    height: 92,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: pkg.highlight
                      ? '3px solid rgba(255,255,255,0.28)'
                      : '3px solid rgba(177,18,38,0.12)',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                  }}
                >
                  <img
                    src={`https://picsum.photos/seed/${pkg.imgSeed}/180/180`}
                    alt={`Package ${pkg.num}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>

              {/* Package number heading */}
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: pkg.highlight ? '#FFFFFF' : '#1F2937',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  marginBottom: 14,
                }}
              >
                প্যাকেজ {pkg.numBN}
              </h3>

              {/* Items */}
              <ul className="space-y-1.5 mb-6 flex-grow">
                {pkg.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: pkg.highlight ? 'rgba(255,255,255,0.85)' : '#4B5563' }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: pkg.highlight ? 'rgba(255,255,255,0.60)' : '#B11226',
                        flexShrink: 0,
                      }}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Price */}
              <div className="mt-auto pt-4" style={{ borderTop: `1px solid ${pkg.highlight ? 'rgba(255,255,255,0.18)' : '#ECECEC'}` }}>
                <p
                  style={{
                    textAlign: 'center',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 800,
                    fontSize: '1.05rem',
                    color: pkg.highlight ? '#FFFFFF' : '#B11226',
                  }}
                >
                  {pkg.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.p
          className="text-center text-sm mt-8"
          style={{ color: '#6B7280', fontFamily: 'Inter, sans-serif' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          ✓ আলাদা কোনো হল ভাড়া ও বাবুর্চি খরচ নেই
          <span className="block text-xs mt-1 text-gray-400">No separate hall rent or chef charges</span>
        </motion.p>
      </div>
    </section>
  );
}
