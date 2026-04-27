import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const PHONE = '919704942983';

const storyImage = {
  src: '/images/kitchen.png',
  fallback: '/images/kitchen.svg',
  alt: 'Traditional Indian kitchen with earthen pots and spices on a wooden shelf',
  width: 800,
  height: 1000,
};

const stats = [
  { value: '200+', label: 'Happy Families' },
  { value: '4.9★', label: 'Google Rating' },
  { value: '100%', label: 'Homemade' },
];

export default function OurStory() {
  const whatsappUrl = `https://wa.me/${PHONE}?text=Hi!%20I%20want%20to%20order%20pickles`;

  return (
    <section id="story" className="py-24 bg-[#FDF6EC] relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B1A1A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src={storyImage.src}
                alt={storyImage.alt}
                className="w-full h-auto hover:scale-105 transition-transform duration-700"
                width={storyImage.width}
                height={storyImage.height}
                onError={(e) => {
                  e.target.src = storyImage.fallback;
                }}
              />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-10 -right-6 md:right-10 bg-white p-8 rounded-[2rem] shadow-xl border border-[#F4A700]/10 grid grid-cols-3 gap-8 hidden sm:grid">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-2xl font-bold text-[#8B1A1A] mb-1">{stat.value}</p>
                  <p className="text-[10px] font-bold text-[#5C4A2A]/40 uppercase tracking-widest leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            {/* Decorative accent */}
            <div className="absolute -inset-6 border-2 border-[#F4A700]/25 rounded-[2.5rem] -z-10" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-[#F4A700]/20 px-4 py-2 rounded-full mb-6">
              <span className="text-[10px] font-bold text-[#8B1A1A] uppercase tracking-widest">
                Our Heritage
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-8 leading-tight">
              A Tradition of Taste from <span className="text-[#8B1A1A]">Our Home</span> to Yours
            </h2>
            <div className="space-y-6 text-lg text-[#5C4A2A]/70 leading-relaxed font-medium">
              <p>
                At Siri Sri Priya Pickles, we believe that the best flavors come from patience, tradition, and authentic ingredients. What started in our home kitchen in Hyderabad has grown into a beloved brand for families who miss the real taste of homemade pickles.
              </p>
              <p>
                We specialize in authentic non-veg specialties like Chicken, Mutton, and Prawns, along with classic veg favorites. Every jar is prepared with sun-dried spices, hand-cut ingredients, and premium oil — just like our grandmothers used to make.
              </p>
            </div>

            {/* Quote */}
            <div className="mt-10 p-8 bg-white/40 rounded-3xl border-l-4 border-[#8B1A1A] relative">
              <Quote className="absolute top-4 right-4 text-[#8B1A1A]/10" size={48} />
              <p className="text-[#1C1C1C] font-serif italic text-xl mb-4 leading-relaxed">
                "We don't just sell pickles; we share the warmth and tradition of an authentic Indian home. No chemicals, no shortcuts — just pure taste."
              </p>
              <p className="text-sm font-bold text-[#8B1A1A]">— Founder, Siri Sri Priya Pickles</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}