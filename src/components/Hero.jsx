import { motion } from 'framer-motion';
import { Star, Shield, Leaf, Truck } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE = '918309358319';

const heroImage = {
  src: '/images/hero.png',
  fallback: '/images/hero.svg',
  alt: 'Authentic Indian Pickles in traditional jars with vibrant spices',
  width: 1000,
  height: 1200,
};

export default function Hero() {
  const whatsappUrl = `https://wa.me/${PHONE}?text=Hi!%20I%20want%20to%20order%20pickles`;

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Background soft glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#FDF6EC] rounded-full blur-[120px] -z-10 opacity-60" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#FFF9F0] rounded-full blur-[120px] -z-10 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-[#FDF6EC] border border-[#F4A700]/20 px-4 py-2 rounded-full mb-8"
            >
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={12} className="fill-[#F4A700] text-[#F4A700]" />
                ))}
              </div>
              <span className="text-[10px] font-bold text-[#5C4A2A] uppercase tracking-wider">
                200+ Happy Families in Karimnagar
              </span>
            </motion.div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-[#1C1C1C] leading-[1.1] mb-8">
              Authentic <span className="text-[#8B1A1A]">Non-Veg</span> & Veg Pickles
            </h1>
            
            <p className="text-lg md:text-xl text-[#5C4A2A]/70 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 font-medium">
              M.S Homemade Pickles brings you the bold, spicy flavors of traditional homemade non-veg specialties like Chicken, Mutton, and Prawns. Add a tasty punch to your meals with our Telangana spices — zero preservatives, 100% love.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#products"
                className="w-full sm:w-auto bg-[#8B1A1A] text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 hover:bg-[#721515] hover:shadow-2xl hover:shadow-[#8B1A1A]/30 hover:-translate-y-1 active:translate-y-0"
              >
                View Menu
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#25D366] text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 hover:bg-[#20bd5a] hover:shadow-2xl hover:shadow-[#25D366]/30 hover:-translate-y-1 active:translate-y-0"
              >
                <WhatsAppIcon size={20} className="fill-current" />
                Order on WhatsApp
              </a>
            </div>

            {/* Trust Tags */}
            <div className="mt-12 pt-10 border-t border-[#FDF6EC] grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { icon: <Shield size={18} />, text: 'Zero Added Colors' },
                { icon: <Leaf size={18} />, text: '100% Homemade' },
                { icon: <Truck size={18} />, text: 'Fast Delivery' },
                { icon: <Star size={18} />, text: '4.9★ Rated' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center lg:items-start gap-2">
                  <div className="text-[#F4A700]">{item.icon}</div>
                  <span className="text-[10px] font-bold text-[#5C4A2A]/60 uppercase tracking-widest">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative lg:ml-auto"
          >
            {/* Background decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full border border-[#F4A700]/10 -z-10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[125%] h-[125%] rounded-full border border-[#F4A700]/5 -z-10" />

            {/* The Main Image */}
            <div className="relative group">
              <div className="rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(139,26,26,0.15)] bg-white border-4 border-white transition-all duration-700 hover:scale-[1.02]">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
                  width={heroImage.width}
                  height={heroImage.height}
                  onError={(e) => {
                    e.target.src = heroImage.fallback;
                  }}
                />
              </div>

              {/* Floating element 1 */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                    <Check size={20} strokeWidth={3} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-[#5C4A2A]/40 uppercase tracking-widest leading-none mb-1">Status</p>
                    <p className="text-sm font-bold text-[#1C1C1C]">Freshly Made Today</p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative accent */}
              <div className="absolute -inset-4 border-2 border-[#F4A700]/30 rounded-[2.5rem] -z-10 transform translate-x-3 translate-y-3" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Check({ size, strokeWidth }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}