import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type MenuItem = {
  name: string;
  nameLocal?: string;
  price: string;
  desc: string;
  img: string; // full URL or /public path
};

const menuData: Record<string, MenuItem[]> = {
  "BBQ": [
    {
      name: "Leg Piece Platter",
      price: "৳430",
      desc: "Smoky grilled leg pieces with fried rice, pickled salad & tangy dressing",
      img: "/rm-legpiece.jpg",
    },
    {
      name: "Spicy Chicken Grill",
      nameLocal: "স্পাইসি চিকেন গ্রিল",
      price: "৳660 (Full) · ৳330 (Half)",
      desc: "Whole charcoal-grilled chicken with house spice rub, served with fresh salad",
      img: "/rm-grilled-chicken.jpg",
    },
    {
      name: "Tandoori Platter",
      nameLocal: "চটপটা তান্দুরি প্লেটার",
      price: "৳360",
      desc: "Chicken tandoori, garlic naan, pickle & seasonal salad",
      img: "/rm-tandoori-platter.png",
    },
    {
      name: "Chicken Tikka Platter",
      nameLocal: "চিকেন টিক্কা প্লেটার",
      price: "৳360",
      desc: "Tender chicken tikka, garlic naan, salad & house pickle",
      img: "/rm-tikka-platter.png",
    },
    {
      name: "Lal Badshah Platter",
      nameLocal: "লাল বাদশাহ প্লেটার",
      price: "৳360",
      desc: "4-pc BBQ wings, butter naan, pickle & crisp garden salad",
      img: "/rm-lal-badshah.png",
    },
    {
      name: "Reshmi Kabab",
      nameLocal: "চিকেন রেশমী কাবাব",
      price: "৳360",
      desc: "Silky chicken reshmi kabab, butter naan, pickle & fresh salad",
      img: "/rm-reshmi-kabab.jpg",
    },
  ],
  "Chinese": [
    {
      name: "Chicken Fried Rice",
      price: "৳280",
      desc: "Wok-tossed jasmine rice with chicken, egg & aromatic spices",
      img: "https://picsum.photos/seed/friedrice9/300/300",
    },
    {
      name: "Kung Pao Chicken",
      price: "৳420",
      desc: "Crispy chicken tossed in bold kung pao sauce with roasted peanuts",
      img: "https://picsum.photos/seed/kungpao3/300/300",
    },
    {
      name: "Beef Noodles",
      price: "৳380",
      desc: "Silky hand-pulled noodles with braised beef, scallion & chilli oil",
      img: "https://picsum.photos/seed/beefnoodle/300/300",
    },
    {
      name: "Steamed Dumplings",
      price: "৳350",
      desc: "Delicate chicken & prawn dumplings, ginger-soy dipping sauce",
      img: "https://picsum.photos/seed/dumpling5/300/300",
    },
    {
      name: "Hot & Sour Soup",
      price: "৳220",
      desc: "Classic silken tofu, bamboo shoots, egg ribbon in rich broth",
      img: "https://picsum.photos/seed/soup11/300/300",
    },
    {
      name: "Crispy Chicken",
      price: "৳380",
      desc: "Golden double-fried chicken pieces, sweet chilli glaze, spring onion",
      img: "https://picsum.photos/seed/crispychick/300/300",
    },
  ],
  "Seafood": [
    {
      name: "Grilled Salmon",
      price: "৳650",
      desc: "Pan-seared Atlantic salmon fillet, herb butter, seasonal greens",
      img: "https://picsum.photos/seed/salmon44/300/300",
    },
    {
      name: "Garlic Butter Prawns",
      price: "৳580",
      desc: "Jumbo tiger prawns, sizzling garlic butter, lemon & parsley",
      img: "https://picsum.photos/seed/prawns8/300/300",
    },
    {
      name: "Lobster Thermidor",
      price: "৳1800",
      desc: "Classic whole lobster, cognac cream sauce, Gruyère gratin",
      img: "https://picsum.photos/seed/lobster99/300/300",
    },
    {
      name: "Seafood Platter",
      price: "৳1200",
      desc: "Seasonal selection of grilled fish, prawns, squid & mussels",
      img: "https://picsum.photos/seed/seafoodplat/300/300",
    },
    {
      name: "Grilled Octopus",
      price: "৳880",
      desc: "Tender chargrilled octopus, smoked paprika, lemon oil & capers",
      img: "https://picsum.photos/seed/octopus6/300/300",
    },
    {
      name: "Fish Fillet",
      price: "৳520",
      desc: "Crispy pan-fried fish fillet, tartare sauce, garden salad",
      img: "https://picsum.photos/seed/fishfil2/300/300",
    },
  ],
  "Fast Food": [
    {
      name: "Beef Burger",
      price: "৳380",
      desc: "Double smash patty, aged cheddar, caramelised onion, brioche bun",
      img: "https://picsum.photos/seed/beefburger/300/300",
    },
    {
      name: "Crispy Chicken Burger",
      price: "৳320",
      desc: "Buttermilk-fried thigh, slaw, pickles, signature sauce",
      img: "https://picsum.photos/seed/chickenburger/300/300",
    },
    {
      name: "Pizza",
      price: "৳480",
      desc: "Hand-stretched thin crust, house tomato, buffalo mozzarella, fresh basil",
      img: "https://picsum.photos/seed/pizza77/300/300",
    },
    {
      name: "Club Sandwich",
      price: "৳280",
      desc: "Grilled chicken, turkey, crispy bacon, avocado, toasted sourdough",
      img: "https://picsum.photos/seed/sandwich3/300/300",
    },
    {
      name: "Loaded Fries",
      price: "৳220",
      desc: "Crispy shoestring fries, cheese sauce, jalapeños, crispy bacon bits",
      img: "https://picsum.photos/seed/fries55/300/300",
    },
    {
      name: "Meal Box",
      price: "৳350",
      desc: "Best meal box in town — curly fries, chicken bites & dipping sauce",
      img: "https://picsum.photos/seed/mealbox2/300/300",
    },
  ],
  "Coffee & Drinks": [
    {
      name: "Signature Cappuccino",
      price: "৳220",
      desc: "Double espresso, silky microfoam, light cocoa dusting",
      img: "https://picsum.photos/seed/cappuccino/300/300",
    },
    {
      name: "Saffron Latte",
      price: "৳280",
      desc: "Premium saffron infusion, steamed oat milk, honey drizzle",
      img: "https://picsum.photos/seed/latte9/300/300",
    },
    {
      name: "Iced Mocha",
      price: "৳260",
      desc: "Cold-brew espresso, dark chocolate, whole milk over crystal ice",
      img: "https://picsum.photos/seed/mocha4/300/300",
    },
    {
      name: "Fresh Berry Juice",
      price: "৳200",
      desc: "Cold-pressed mixed berry blend, no added sugar, served chilled",
      img: "https://picsum.photos/seed/berryjuice/300/300",
    },
    {
      name: "Iced Coffee",
      price: "৳240",
      desc: "Single-origin cold brew, brown sugar syrup, touch of cream",
      img: "https://picsum.photos/seed/icedcoffee/300/300",
    },
    {
      name: "Virgin Piña Colada",
      price: "৳220",
      desc: "Coconut cream, fresh pineapple, crushed ice, toasted coconut rim",
      img: "https://picsum.photos/seed/pinacolada/300/300",
    },
  ],
};

const categories = Object.keys(menuData);

const categoryIcons: Record<string, string> = {
  "BBQ": "🔥",
  "Chinese": "🥢",
  "Seafood": "🦞",
  "Fast Food": "🍔",
  "Coffee & Drinks": "☕",
};

export function Menu() {
  const [activeTab, setActiveTab] = useState(categories[0]);

  const cardVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.38, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section
      id="menu"
      style={{ background: '#FAFAFA' }}
      className="py-20 md:py-28 relative overflow-hidden"
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(177,18,38,0.03) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(177,18,38,0.03) 0%, transparent 50%)',
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">

        {/* Heading */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              style={{ color: '#B11226', letterSpacing: '0.22em', fontFamily: 'Inter, sans-serif' }}
              className="uppercase text-xs font-semibold mb-3"
            >
              CURATED FOR YOU
            </p>
            <h2
              style={{ fontFamily: "'Playfair Display', serif", color: '#1F2937' }}
              className="text-3xl md:text-5xl font-bold mb-5 leading-tight"
            >
              Our Signature Menu
            </h2>
            {/* Red underline */}
            <div className="flex justify-center">
              <div
                style={{ background: 'linear-gradient(90deg, #B11226, #E63946)', borderRadius: 4 }}
                className="h-[3px] w-16"
              />
            </div>
          </motion.div>
        </div>

        {/* Category tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-14"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {categories.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  borderRadius: 9999,
                  padding: '10px 22px',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  border: isActive ? 'none' : '1px solid #ECECEC',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  background: isActive
                    ? 'linear-gradient(135deg, #B11226, #E63946)'
                    : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#4B5563',
                  boxShadow: isActive
                    ? '0 4px 16px rgba(177,18,38,0.30)'
                    : '0 2px 6px rgba(0,0,0,0.06)',
                  transform: isActive ? 'scale(1.04)' : 'scale(1)',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = '#B11226';
                    (e.currentTarget as HTMLButtonElement).style.color = '#B11226';
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 12px rgba(177,18,38,0.12)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = '#ECECEC';
                    (e.currentTarget as HTMLButtonElement).style.color = '#4B5563';
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 2px 6px rgba(0,0,0,0.06)';
                  }
                }}
              >
                <span className="mr-2">{categoryIcons[cat]}</span>
                {cat}
              </button>
            );
          })}
        </motion.div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {menuData[activeTab].map((item, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                animate="show"
                style={{
                  borderRadius: 22,
                  border: '1px solid #ECECEC',
                  background: 'rgba(255,255,255,0.82)',
                  backdropFilter: 'blur(14px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(14px) saturate(160%)',
                  boxShadow: '0 2px 14px rgba(0,0,0,0.06)',
                  transition: 'all 0.28s ease',
                  cursor: 'default',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '28px 22px 22px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow = '0 12px 40px rgba(177,18,38,0.14)';
                  el.style.border = '1px solid rgba(177,18,38,0.35)';
                  el.style.transform = 'translateY(-6px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow = '0 2px 14px rgba(0,0,0,0.06)';
                  el.style.border = '1px solid #ECECEC';
                  el.style.transform = 'translateY(0)';
                }}
              >
                {/* Circular image */}
                <div
                  style={{
                    width: 108,
                    height: 108,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '3px solid rgba(177,18,38,0.10)',
                    marginBottom: 18,
                    boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
                    position: 'relative',
                    flexShrink: 0,
                  }}
                  className="group-img"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.55s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.12)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)';
                    }}
                  />
                </div>

                {/* Name */}
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: '#1F2937',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    textAlign: 'center',
                    marginBottom: 4,
                    lineHeight: 1.3,
                  }}
                >
                  {item.name}
                </h3>

                {/* Bengali subtitle */}
                {item.nameLocal && (
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      color: '#B11226',
                      fontSize: '0.72rem',
                      fontWeight: 500,
                      textAlign: 'center',
                      marginBottom: 8,
                      opacity: 0.8,
                    }}
                  >
                    {item.nameLocal}
                  </p>
                )}

                {/* Description */}
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    color: '#6B7280',
                    fontSize: '0.8rem',
                    lineHeight: 1.65,
                    textAlign: 'center',
                    marginBottom: 18,
                    flexGrow: 1,
                    padding: '0 4px',
                  }}
                >
                  {item.desc}
                </p>

                {/* Price pill */}
                <span
                  style={{
                    display: 'inline-block',
                    padding: '6px 20px',
                    borderRadius: 9999,
                    background: '#FFFFFF',
                    border: '1.5px solid #B11226',
                    color: '#B11226',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    letterSpacing: '0.01em',
                    boxShadow: '0 2px 8px rgba(177,18,38,0.08)',
                  }}
                >
                  {item.price}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={() => document.querySelector('#reservations')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              padding: '12px 40px',
              borderRadius: 9999,
              background: '#FFFFFF',
              border: '1.5px solid #B11226',
              color: '#B11226',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 700,
              fontSize: '0.8rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: '0 2px 10px rgba(177,18,38,0.10)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = 'linear-gradient(135deg, #B11226, #E63946)';
              el.style.color = '#FFFFFF';
              el.style.boxShadow = '0 6px 20px rgba(177,18,38,0.30)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = '#FFFFFF';
              el.style.color = '#B11226';
              el.style.boxShadow = '0 2px 10px rgba(177,18,38,0.10)';
            }}
          >
            Reserve Your Table
          </button>
        </motion.div>
      </div>
    </section>
  );
}
