import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE = '918309358319';

const categories = ['Veg', 'Non-Veg', 'Special'];

const products = [
  // ── Veg Pickles 🥬 ──
  {
    id: 1,
    name: 'Tomato Pickle',
    category: 'Veg',
    price: '350',
    weight: '1 kg',
    description: 'Sun-ripened tomatoes slow-cooked into a rich, tangy pickle with fresh red chilies and aromatic spices.',
    image: '/images/products/tomato.png',
    isNonVeg: false,
  },
  {
    id: 101,
    name: 'Mango Pickle (Avakaya)',
    category: 'Veg',
    price: '499',
    weight: '1 kg',
    description: 'The King of Pickles. Classic South Indian mango pickle with fiery mustard and sesame oil. An absolute favorite.',
    image: '/images/products/mango.png',
    tag: 'Best Seller',
    isNonVeg: false,
  },
  {
    id: 102,
    name: 'Amla Pickle',
    category: 'Veg',
    price: '450',
    weight: '1 kg',
    description: 'Nutritious gooseberries pickled in traditional spices and premium oil. A perfect balance of sour and spicy.',
    image: '/images/products/amla.png',
    tag: 'Healthy',
    isNonVeg: false,
  },
  {
    id: 103,
    name: 'Drumstick Pickle',
    category: 'Veg',
    price: '450',
    weight: '1 kg',
    description: 'Tender drumsticks marinated in a rich, flavorful masala. A rare and delicious rural delicacy.',
    image: '/images/products/drumstick.png',
    isNonVeg: false,
  },
  {
    id: 2,
    name: 'Lemon Pickle',
    category: 'Veg',
    price: '499',
    weight: '1 kg',
    description: 'Zesty lemons aged in traditional spices and salt. A tangy classic that pairs with every meal.',
    image: '/images/products/lemon-premium.png',
    isNonVeg: false,
  },
  {
    id: 3,
    name: 'Ginger Pickle',
    category: 'Veg',
    price: '450',
    weight: '1 kg',
    description: 'Fresh ginger blended with roasted spices and premium oil. A bold kick for every bite.',
    image: '/images/products/ginger.png',
    isNonVeg: false,
  },
  {
    id: 4,
    name: 'Chinthakay Pickle',
    category: 'Veg',
    price: '450',
    weight: '1 kg',
    description: 'Tangy tamarind (chinthakay) infused with red chili and fenugreek. A beloved Telangana specialty.',
    image: '/images/products/chinthakay.png',
    isNonVeg: false,
  },
  {
    id: 5,
    name: 'Pandu Mirchi Pickle',
    category: 'Veg',
    price: '450',
    weight: '1 kg',
    description: 'Whole ripe red chilies marinated in mustard and sesame. Spicy, smoky, and full of flavor.',
    image: '/images/products/pandumirchi.png',
    isNonVeg: false,
  },
  {
    id: 6,
    name: 'Gongura Pickle',
    category: 'Veg',
    price: '450',
    weight: '1 kg',
    description: 'Tangy sorrel leaves blended with roasted spices. A traditional Telangana delicacy that tastes like home.',
    image: '/images/products/gongura.png',
    tag: 'Popular',
    isNonVeg: false,
  },
  {
    id: 7,
    name: 'Kothimir Pickle',
    category: 'Veg',
    price: '399',
    weight: '1 kg',
    description: 'Fresh coriander leaves ground with green chilies and garlic into a vibrant, aromatic pickle.',
    image: '/images/products/kothimir.png',
    isNonVeg: false,
  },
  {
    id: 8,
    name: 'Pudina Pickle',
    category: 'Veg',
    price: '399',
    weight: '1 kg',
    description: 'Cool mint leaves blended with spicy green chilies and tangy lemon. Refreshing and bold.',
    image: '/images/products/pudina.png',
    isNonVeg: false,
  },
  {
    id: 9,
    name: 'Kakarkai Pickle',
    category: 'Veg',
    price: '399',
    weight: '1 kg',
    description: 'Crunchy raw mango pieces marinated in traditional mustard and chili spice blend. Tangy perfection.',
    image: '/images/products/kakarkai.png',
    isNonVeg: false,
  },

  // ── Non-Veg Pickles 🍗 ──
  {
    id: 10,
    name: 'Chicken Bone Pickle',
    category: 'Non-Veg',
    price: '899',
    weight: '1 kg',
    description: 'Tender chicken pieces with bone, fried and marinated in our secret spicy masala. Full of flavor.',
    image: '/images/products/chicken-premium.png',
    tag: 'Best Seller',
    isNonVeg: true,
  },
  {
    id: 11,
    name: 'Chicken Boneless Pickle',
    category: 'Non-Veg',
    price: '1399',
    weight: '1 kg',
    description: 'Premium boneless chicken chunks in a rich, traditional spice blend. Pure meat, zero waste.',
    image: '/images/products/chicken-boneless.png',
    tag: 'Premium',
    isNonVeg: true,
  },
  {
    id: 12,
    name: 'Mutton Bone Pickle',
    category: 'Non-Veg',
    price: '1800',
    weight: '1 kg',
    description: 'Juicy mutton pieces with bone in a deep, aromatic gravy of traditional spices and premium oil.',
    image: '/images/products/mutton.png',
    isNonVeg: true,
  },
  {
    id: 13,
    name: 'Mutton Boneless Pickle',
    category: 'Non-Veg',
    price: '2150',
    weight: '1 kg',
    description: 'Royal boneless mutton chunks slow-cooked in a rich, heritage spice blend. The ultimate indulgence.',
    image: '/images/products/mutton-boneless.png',
    tag: 'Must Try',
    isNonVeg: true,
  },
  {
    id: 14,
    name: 'Prawns Pickle',
    category: 'Non-Veg',
    price: '1800',
    weight: '1 kg',
    description: 'Fresh prawns tossed in zesty Telangana spices. Perfectly balanced heat and coastal tanginess.',
    image: '/images/products/prawns.png',
    isNonVeg: true,
  },
  {
    id: 15,
    name: 'Fish (Korameenu) Pickle',
    category: 'Non-Veg',
    price: '1750',
    weight: '1 kg',
    description: 'Premium Korameenu fish marinated in a tangy, spicy blend. A coastal Andhra classic.',
    image: '/images/products/fish.png',
    isNonVeg: true,
  },
  {
    id: 16,
    name: 'Boti Pickle',
    category: 'Non-Veg',
    price: '1600',
    weight: '1 kg',
    description: 'Tender mutton boti (offal) cooked in a bold, rustic spice blend. A true non-veg delicacy.',
    image: '/images/products/boti.png',
    isNonVeg: true,
  },

  // ── Special Items ⭐ ──
  {
    id: 17,
    name: 'Gongura Chicken',
    category: 'Special',
    price: '1600',
    weight: '1 kg',
    description: 'Tangy gongura leaves combined with spicy chicken. The best of both worlds in one jar.',
    image: '/images/products/gongura-chicken.png',
    tag: '⭐ Special',
    isNonVeg: true,
  },
  {
    id: 18,
    name: 'Gongura Mutton',
    category: 'Special',
    price: '2350',
    weight: '1 kg',
    description: 'Rich mutton paired with tangy gongura in a signature spice blend. A premium Telangana specialty.',
    image: '/images/products/gongura-mutton.png',
    tag: '⭐ Special',
    isNonVeg: true,
  },
  {
    id: 19,
    name: 'Gongura Prawns',
    category: 'Special',
    price: '1999',
    weight: '1 kg',
    description: 'Succulent prawns and tangy gongura leaves united in a fiery, flavorful pickle. A coastal masterpiece.',
    image: '/images/products/gongura-prawns.png',
    tag: '⭐ Special',
    isNonVeg: true,
  },
  {
    id: 20,
    name: 'Gongura Boti',
    category: 'Special',
    price: '1750',
    weight: '1 kg',
    description: 'Tender boti meets tangy gongura in this bold, rustic specialty. An authentic village favourite.',
    image: '/images/products/boti.png',
    tag: '⭐ Special',
    isNonVeg: true,
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('Veg');

  const filteredProducts = products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-24 bg-[#FDF6EC]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[#8B1A1A] font-bold tracking-widest uppercase text-sm mb-3"
          >
            Our Full Menu
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6"
          >
            Authentic Homemade Pickles
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mt-8"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-[#8B1A1A] text-white shadow-lg shadow-[#8B1A1A]/20 scale-105'
                    : 'bg-white text-[#5C4A2A]/60 hover:bg-[#FDF6EC] border border-[#8B1A1A]/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-[2rem] overflow-hidden border border-[#8B1A1A]/5 hover:border-[#F4A700]/30 transition-all duration-500 hover:shadow-2xl hover:shadow-[#F4A700]/10 flex flex-col"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {product.tag && (
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-lg">
                      <span className="text-[#8B1A1A] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles size={10} />
                        {product.tag}
                      </span>
                    </div>
                  )}
                  {/* Non-Veg / Veg Badge */}
                  <div className={`absolute top-4 right-4 w-6 h-6 border-2 flex items-center justify-center rounded-sm bg-white/80 ${product.isNonVeg ? 'border-red-600' : 'border-green-600'}`}>
                    <div className={`w-2.5 h-2.5 rounded-full ${product.isNonVeg ? 'bg-red-600' : 'bg-green-600'}`} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-xl font-bold text-[#1C1C1C] group-hover:text-[#8B1A1A] transition-colors duration-300">
                      {product.name}
                    </h3>
                    <div className="flex flex-col items-end">
                      <span className="text-xl font-bold text-[#8B1A1A]">₹{product.price}</span>
                      <span className="text-[10px] text-[#5C4A2A]/40 font-bold uppercase">{product.weight}</span>
                    </div>
                  </div>
                  
                  <p className="text-[#5C4A2A]/70 text-sm leading-relaxed mb-6">
                    {product.description}
                  </p>

                  <div className="mt-auto pt-6 border-t border-[#8B1A1A]/5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#25D366] uppercase tracking-wider">
                      <Check size={12} strokeWidth={3} />
                      Freshly Prepared
                    </div>
                    
                    <a
                      href={`https://wa.me/${PHONE}?text=Hi!%20I%20want%20to%20order%20${product.name.replace(' ', '%20')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/30 hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <WhatsAppIcon size={14} className="fill-current" />
                      Order Now
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Custom Order Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-br from-[#8B1A1A] to-[#6B1010] rounded-[2.5rem] p-10 md:p-16 text-center text-white relative overflow-hidden"
        >
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23F4A700' fill-opacity='1'%3E%3Ccircle cx='3' cy='3' r='1.5'/%3E%3C/g%3E%3C/svg%3E")`,
          }} />
          
          <h3 className="font-serif text-3xl md:text-4xl font-bold mb-6 relative z-10">Don't see your favorite?</h3>
          <p className="text-white/80 text-lg mb-3 max-w-2xl mx-auto relative z-10">
            We specialize in custom orders and bulk party requests. Whether it's a specific non-veg dish or a unique seasonal veg pickle, just let us know!
          </p>
          <p className="text-[#F4A700] font-bold text-base mb-8 relative z-10">🌍 International Orders Available</p>
          <a
            href={`https://wa.me/${PHONE}?text=Hi!%20I%20want%20to%20place%20a%20custom%20pickle%20order.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#F4A700] text-[#1C1C1C] px-10 py-4 rounded-2xl font-bold transition-all duration-300 hover:shadow-xl hover:shadow-[#F4A700]/30 hover:scale-105 active:scale-95 relative z-10"
          >
            <WhatsAppIcon size={20} className="fill-current" />
            WhatsApp Your Request
          </a>
        </motion.div>
      </div>
    </section>
  );
}