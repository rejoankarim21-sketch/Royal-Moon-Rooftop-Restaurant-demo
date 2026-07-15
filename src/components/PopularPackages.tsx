import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const BENGALI_FONT = "'Hind Siliguri', 'Noto Sans Bengali', sans-serif";
const SERIF_FONT   = "'Playfair Display', serif";

// Strip image: 165×451px → scaled to 82px wide = 224px tall
// Centers: top≈37px, mid≈112px, bot≈187px; container center=41px
// bgPos y = 41 - imageCenter
const packages = [
  {
    numBN: "১",
    name: "প্যাকেজ ১",
    price: "৳৮৯০ টাকা প্রতি",
    bgPos: "center 4px",   // top image (rice/fish platter)
    items: [
      "পোলাও",
      "মুরগির রোস্ট",
      "মুরগির ফ্রাই",
      "গরুর রেজালা",
      "সালাদ",
      "দই",
      "পানি",
    ],
  },
  {
    numBN: "২",
    name: "প্যাকেজ ২",
    price: "৳৯০০ টাকা প্রতি",
    bgPos: "center -71px", // middle image (whole roasted chicken)
    items: [
      "পোলাও",
      "মুরগির রোস্ট",
      "মুরগির ফ্রাই",
      "গরুর রেজালা",
      "সালাদ",
      "জর্দা",
      "পানি",
    ],
  },
  {
    numBN: "৩",
    name: "প্যাকেজ ৩",
    price: "৳১১০০ টাকা প্রতি",
    bgPos: "center -146px", // bottom image (fried meat/curry)
    items: [
      "কাচি",
      "মুরগির রোস্ট",
      "মুরগির ফ্রাই",
      "জালি কাবাব",
      "চাটনি",
      "বোরহানি",
      "সালাদ",
      "ফিরনী",
      "পানি",
    ],
  },
  {
    numBN: "৪",
    name: "প্যাকেজ ৪",
    price: "৳১২৫০ টাকা প্রতি",
    bgPos: "center -71px", // middle image (chicken — suits mixed chicken pkg)
    items: [
      "পোলাও",
      "মুরগির রোস্ট",
      "মুরগির ফ্রাই",
      "গরুর টিক্কা",
      "গরুর কালিয়া",
      "চিকেন ভেজিটেবল",
      "বোরহানি",
      "ফিরনী",
      "পানি",
    ],
  },
];

export function PopularPackages() {
  return (
    <section style={{ background: '#fff', paddingTop: 48, paddingBottom: 52 }}>
      <div className="container mx-auto px-4 md:px-6">

        {/* Header row */}
        <div className="flex items-baseline justify-between mb-8">
          <h2 style={{ fontFamily: SERIF_FONT, fontSize: '1.75rem', fontWeight: 700, lineHeight: 1.2 }}>
            <span style={{ color: '#111' }}>Popular </span>
            <span style={{ color: '#B11226' }}>Packages</span>
          </h2>
          <button
            onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center gap-1 text-sm font-semibold"
            style={{ color: '#B11226', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}
          >
            <span className="group-hover:underline underline-offset-2">View Full Menu</span>
            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.42, delay: idx * 0.07 }}
              className="group"
              style={{
                background: '#fff',
                border: '1px solid #E5E7EB',
                borderRadius: 16,
                padding: '18px 16px 14px',
                position: 'relative',
                boxShadow: '0 2px 10px rgba(0,0,0,0.055)',
                transition: 'all 0.25s ease',
                display: 'flex',
                flexDirection: 'column',
              }}
              whileHover={{
                y: -5,
                boxShadow: '0 12px 36px rgba(177,18,38,0.13)',
                borderColor: 'rgba(177,18,38,0.30)',
              }}
            >
              {/* Red badge — top right */}
              <div
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 14,
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: '#B11226',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: BENGALI_FONT,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  zIndex: 2,
                  boxShadow: '0 2px 8px rgba(177,18,38,0.40)',
                }}
              >
                {pkg.numBN}
              </div>

              {/* Card body: text left + image right */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 14 }}>

                {/* Left — name + items */}
                <div style={{ flex: 1, minWidth: 0, paddingRight: 4 }}>
                  {/* Package name */}
                  <p
                    style={{
                      fontFamily: BENGALI_FONT,
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      color: '#111827',
                      marginBottom: 10,
                    }}
                  >
                    {pkg.name}
                  </p>

                  {/* Items list */}
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                    {pkg.items.map((item, i) => (
                      <li
                        key={i}
                        style={{
                          fontFamily: BENGALI_FONT,
                          fontSize: '0.75rem',
                          color: '#374151',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          marginBottom: 3,
                          lineHeight: 1.45,
                        }}
                      >
                        {/* Bullet dot */}
                        <span
                          style={{
                            display: 'inline-block',
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            background: '#374151',
                            flexShrink: 0,
                          }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right — circular food image (cropped from strip) */}
                <div
                  style={{
                    width: 82,
                    height: 82,
                    flexShrink: 0,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '2px solid #E5E7EB',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.10)',
                    marginTop: 2,
                    backgroundImage: "url('/rm-pkg-food-strip.png')",
                    backgroundSize: '82px 224px',
                    backgroundPosition: pkg.bgPos,
                    backgroundRepeat: 'no-repeat',
                    transition: 'transform 0.5s ease',
                  }}
                  className="group-hover:scale-110"
                />
              </div>

              {/* Price pill — bottom, full width centred */}
              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'center' }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '5px 18px',
                    borderRadius: 9999,
                    background: '#fff',
                    border: '1.5px solid #B11226',
                    color: '#B11226',
                    fontFamily: BENGALI_FONT,
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    letterSpacing: '0.01em',
                    boxShadow: '0 1px 5px rgba(177,18,38,0.08)',
                  }}
                >
                  {pkg.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <p
          style={{
            textAlign: 'center',
            marginTop: 20,
            fontFamily: BENGALI_FONT,
            fontSize: '0.78rem',
            color: '#9CA3AF',
          }}
        >
          ✓ আলাদা কোনো হল ভাড়া ও বাবুর্চি খরচ নেই
        </p>
      </div>
    </section>
  );
}
