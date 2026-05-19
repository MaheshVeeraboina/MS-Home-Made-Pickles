import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE = '918309358319';

const steps = [
  {
    number: '01',
    title: 'Browse & Choose',
    description: 'Explore our handcrafted pickle collection. Our most loved: Avakaya and Gongura Pachadi.',
    photo: '/images/step-browse.png',
    borderColor: '#FF6B35',
  },
  {
    number: '02',
    title: 'Message Us on WhatsApp',
    description: 'Tap "Order Now" on any product or section. We confirm within 2 hours — your order is then prepared fresh.',
    photo: '/images/step-whatsapp.png',
    borderColor: '#25D366',
  },
  {
    number: '03',
    title: 'Fresh to Your Door',
    description: 'Delivered across Karimnagar & surrounding areas within 1–2 days. Pay on delivery available.',
    photo: '/images/step-delivery.png',
    borderColor: '#4A90D9',
  },
];

const whatsappUrl = `https://wa.me/${PHONE}?text=Hi!%20I%20want%20to%20order%20pickles`;

export default function HowToOrder() {
  return (
    <section className="py-24 bg-[#8B1A1A] text-white relative overflow-hidden">
      {/* Background decorative text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-serif text-[15vw] font-bold text-white/[0.03] whitespace-nowrap">
          ORDER FRESH
        </span>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F4A700]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#F4A700]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center max-w-xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#F4A700] text-sm font-bold tracking-widest uppercase mb-3">
            Simple Process
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            Ordering is Effortless
          </h2>
          <p className="text-white/60 text-base sm:text-lg">
            Fresh pickles at your door in 3 simple steps
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-[72px] left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-px bg-gradient-to-r from-[#F4A700]/30 via-[#F4A700]/50 to-[#F4A700]/30" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center text-center relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {/* Step circle with photo */}
              <div className="relative mb-6">
                <div
                  className="w-28 h-28 rounded-full border-2 relative z-10 shadow-lg shadow-black/20 overflow-hidden"
                  style={{ borderColor: step.borderColor + '66' }}
                >
                  <img
                    src={step.photo}
                    alt={step.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                  />
                </div>
                {/* Step number */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#F4A700] text-[#8B1A1A] rounded-full flex items-center justify-center text-xs font-bold z-20">
                  {i + 1}
                </div>
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl sm:text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-white hover:bg-[#FDF6EC] text-[#8B1A1A] px-10 py-4 rounded-full font-bold text-base transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            <WhatsAppIcon size={20} className="fill-current" />
            Start Your Order on WhatsApp
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </a>
          <p className="text-white/40 text-sm mt-4">
            No account needed · Pay on delivery available
          </p>
        </motion.div>
      </div>
    </section>
  );
}