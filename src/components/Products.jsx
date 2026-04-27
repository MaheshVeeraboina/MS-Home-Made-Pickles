import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE = '919704942983';

const categories = ['All', 'Non-Veg', 'Veg'];

const products = [
  {
    id: 1,
    name: 'Special Chicken Pickle',
    category: 'Non-Veg',
    price: '450',
    weight: '500g',
    description: 'Tender chicken pieces fried to perfection and marinated in our secret spicy masala. No preservatives.',
    image: '/images/products/chicken.png',
    tag: 'Best Seller',
    isNonVeg: true,
  },
  {
    id: 2,
    name: 'Premium Mutton Pickle',
    category: 'Non-Veg',
    price: '650',
    weight: '500g',
    description: 'Juicy boneless mutton chunks in a rich, traditional spice blend. A true royalty among pickles.',
    image: '/images/products/mutton.png',
    tag: 'Must Try',
    isNonVeg: true,
  },
  {
    id: 3,
    name: 'Spicy Prawns Pickle',
    category: 'Non-Veg',
    price: '550',
    weight: '500g',
    description: 'Fresh prawns tossed in zesty spices. Perfectly balanced heat and tanginess.',
    image: '/images/products/prawns.png',
    isNonVeg: true,
  },
  {
    id: 4,
    name: 'Special Mango Avakaya',
    category: 'Veg',
    price: '250',
    weight: '500g',
    description: 'The king of pickles. Authentic Andhra style with hand-cut mangoes and sun-dried mustard spices.',
    image: '/images/products/avakaya.png',
    isNonVeg: false,
  },
  {
    id: 5,
    name: 'Spicy Gongura Pickle',
    category: 'Veg',
    price: '200',
    weight: '500g',
    description: 'Tangy sorrel leaves blended with roasted spices. A traditional delicacy that tastes like home.',
    image: '/images/products/gongura.png',
    isNonVeg: false,
  },
  {
    id: 6,
    name: 'Handmade Garlic Pickle',
    category: 'Veg',
    price: '220',
    weight: '500g',
    description: 'Perfectly cured garlic cloves in a spicy, aromatic gravy. Great for immunity and taste.',
    image: '/images/products/garlic.png',
    isNonVeg: false,
  },
  {
    id: 7,
    name: 'Fresh Tomato Pickle',
    category: 'Veg',
    price: '180',
    weight: '500g',
    description: 'Sun-ripened tomatoes slow-cooked into a rich, tangy concentrate with fresh chilies.',
    image: '/images/products/tomato.png',
    isNonVeg: false,
  },
  {
    id: 8,
    name: 'Zesty Ginger Pickle',
    category: 'Veg',
    price: '220',
    weight: '500g',
    description: 'Fresh ginger blended with traditional spices. Perfectly balanced sweetness and heat.',
    image: '/images/products/ginger.png',
    isNonVeg: false,
  },
  {
    id: 9,
    name: 'Mixed Vegetable Pickle',
    category: 'Veg',
    price: '190',
    weight: '500g',
    description: 'A vibrant medley of seasonal vegetables preserved in our signature spice blend.',
    image: '/images/products/mixed.png',
    isNonVeg: false,
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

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
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto relative z-10">
            We specialize in custom orders and bulk party requests. Whether it's a specific non-veg dish or a unique seasonal veg pickle, just let us know!
          </p>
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