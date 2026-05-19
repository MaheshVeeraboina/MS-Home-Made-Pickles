import { motion } from 'framer-motion';

const features = [
  {
    title: 'Authentic Recipes',
    description: 'Recipes passed down through generations — not adapted for mass production. Every jar is made the traditional way.',
    photo: '/images/why-recipes.png',
  },
  {
    title: 'Zero Preservatives',
    description: 'Natural preservation — oil, salt, and spices. No artificial colours, no additives, no shortcuts.',
    photo: '/images/why-natural.png',
  },
  {
    title: 'Honest Pricing',
    description: 'Premium taste doesn\'t mean premium markup. We believe real food should be accessible to every family.',
    photo: '/images/why-pricing.png',
  },
  {
    title: 'Made Fresh Per Order',
    description: 'We don\'t stock for months. Your pickle is prepared close to when you order — maximum freshness, always.',
    photo: '/images/why-fresh.png',
  },
  {
    title: '4.8★ Real Reviews',
    description: 'Our rating comes from real families in Karimnagar — not incentivised reviews. Over 200 repeat customers.',
    photo: '/images/why-reviews.png',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#F4A700] text-sm font-bold tracking-widest uppercase mb-3">
            Why Choose Us
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1C1C] mb-4 leading-tight">
            Why Families Trust Us
          </h2>
          <p className="text-[#5C4A2A]/70 text-lg">
            There are many pickle sellers. Here's why 200+ Karimnagar families keep coming back.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="flex flex-wrap justify-center gap-5 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] group relative bg-[#FDF6EC]/50 hover:bg-[#FDF6EC] border border-transparent hover:border-[#F4A700]/30 rounded-3xl overflow-hidden flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#F4A700]/10"
            >
              {/* Photo */}
              <div className="w-full aspect-[16/10] overflow-hidden">
                <img
                  src={feature.photo}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="p-7 md:p-8">
                <h3 className="font-serif text-xl font-bold text-[#1C1C1C] mb-2">{feature.title}</h3>
                <p className="text-[#5C4A2A]/70 text-sm leading-relaxed">{feature.description}</p>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full bg-[#F4A700]/0 group-hover:bg-[#F4A700]/30 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}