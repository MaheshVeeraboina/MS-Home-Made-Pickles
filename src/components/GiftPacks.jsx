import { motion } from 'framer-motion';
import { CheckCircle2, Gift } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE = '918309358319';

const features = [
  'Choose your own pickle combination',
  'Premium gift packaging available',
  'Personal handwritten message card',
  'Bulk orders for corporate gifting',
  'NRI shipping assistance',
];

const giftImage = {
  src: '/images/gift-hamper.png',
  fallback: '/images/gift-hamper.svg',
  alt: 'Beautiful gift hamper with Indian food products and decorative packaging',
  width: 800,
  height: 600,
};

const occasions = ['Ugadi', 'Diwali', 'Sankranti', 'Ramadan', 'Birthdays', 'Housewarmings'];

const whatsappUrl = `https://wa.me/${PHONE}?text=Hi!%20I%27m%20interested%20in%20a%20festival%20gift%20pack.%20Can%20you%20share%20details%3F`;

export default function GiftPacks() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#FDF6EC] via-[#FFF8E7] to-[#FDF6EC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
<div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-black/10">
            <img
              src={giftImage.src}
              alt={giftImage.alt}
              width={giftImage.width}
              height={giftImage.height}
              className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
              onError={(e) => { e.currentTarget.src = giftImage.fallback; }}
            />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Overlay badge */}
            <motion.div
              className="absolute -bottom-4 -right-4 sm:bottom-6 sm:right-6 bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-xl border border-white/60"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Gift size={16} className="text-[#F4A700]" />
                <span className="text-sm font-bold text-[#8B1A1A]">Gift Ready</span>
              </div>
              <p className="text-xs text-[#5C4A2A]/60">Premium packaging included</p>
            </motion.div>

            {/* Occasion tags */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {occasions.map((occ) => (
                <span key={occ} className="bg-white/90 backdrop-blur-sm text-xs font-semibold text-[#1C1C1C] px-3 py-1 rounded-full shadow-sm">
                  {occ}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="flex flex-col"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="text-[#F4A700] text-sm font-bold tracking-widest uppercase mb-4">
              Perfect for Gifting
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1C1C] mb-5 leading-tight">
              Festival Packs & Gift Hampers
            </h2>

            <p className="text-[#5C4A2A]/70 text-base sm:text-lg leading-relaxed mb-8">
              Make someone's day with a taste of tradition. Our festival packs include 3–5 pickle varieties in premium packaging — perfect for any celebration.
            </p>

            {/* Features */}
            <ul className="space-y-3 mb-10">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#2D5016] mt-0.5 shrink-0" />
                  <span className="text-[#1C1C1C] font-medium text-sm sm:text-base">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 shadow-lg shadow-[#25D366]/20 hover:shadow-[#25D366]/35 hover:-translate-y-0.5"
              >
                <WhatsAppIcon size={18} className="fill-current" />
                Enquire About Gift Packs
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}