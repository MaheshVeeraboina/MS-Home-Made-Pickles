import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE = '919704942983';

const reviews = [
  {
    id: 1,
    name: 'Gopal Sahoo',
    role: 'Verified Customer',
    rating: 5,
    text: 'One of the Authentic home made non veg pickle, I ordered chicken 1kg and mutton 1kg pickle, the flavour is awesome and they no added any kind of colour and artificial ingredients. It\'s totally 100% pure and naturally made by own home. I highly recommend to non veg pickle lovers. 👍',
    date: '2 years ago',
  },
  {
    id: 2,
    name: 'Nimmakuri Deepthi',
    role: 'Local Guide',
    rating: 5,
    text: 'Received the pickles andi they r really fresh and really tasty 😋 Will definitely order again from you. The chicken pickle is my favourite.',
    date: 'a year ago',
  },
  {
    id: 3,
    name: 'Sai Sravanthi',
    role: 'Verified Customer',
    rating: 5,
    text: 'Hello all, Highly recommended! The taste is unbeatable when compared with the famous food savory giants in the city. Hassle free service.',
    date: 'a year ago',
  },
  {
    id: 4,
    name: 'Customer Review',
    role: 'Google Review',
    rating: 5,
    text: 'I ordered Chicken pickle it\'s very tasty and reasonable price. Unbeatable taste when compared with the famous food giants in the city.',
    date: 'Recently',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Reviews() {
  const whatsappUrl = `https://wa.me/${PHONE}?text=Hi!%20I%20want%20to%20order%20pickles`;
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth > 768 ? 400 : scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="reviews" className="py-24 bg-white overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FDF6EC] rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-60" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#FDF6EC] rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center max-w-xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-[#F4A700] text-sm font-bold tracking-widest uppercase mb-3">Testimonials</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-4">What Families Say</h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl font-bold text-[#1C1C1C]">4.9</span>
            <div className="flex text-[#F4A700]">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={18} fill="currentColor" />
              ))}
            </div>
            <span className="text-[#5C4A2A]/50 font-medium">(97 Reviews)</span>
          </div>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative group">
          {/* Navigation Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-20 w-12 h-12 bg-white rounded-full shadow-xl border border-gray-100 flex items-center justify-center text-[#8B1A1A] hover:bg-[#8B1A1A] hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 hidden md:flex"
            aria-label="Previous reviews"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-20 w-12 h-12 bg-white rounded-full shadow-xl border border-gray-100 flex items-center justify-center text-[#8B1A1A] hover:bg-[#8B1A1A] hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 hidden md:flex"
            aria-label="Next reviews"
          >
            <ChevronRight size={24} />
          </button>

          {/* Reviews Scroll Area */}
          <motion.div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {reviews.map((review) => (
              <motion.div
                key={review.id}
                variants={itemVariants}
                className="flex-shrink-0 w-full md:w-[450px] snap-center bg-[#FDF6EC]/40 backdrop-blur-sm border border-[#F4A700]/10 p-8 md:p-10 rounded-[2.5rem] relative hover:bg-white hover:shadow-2xl hover:shadow-[#F4A700]/10 transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="flex gap-1 text-[#F4A700]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-[#5C4A2A]/40 uppercase tracking-widest">
                    {review.date}
                  </span>
                </div>

                <p className="text-[#1C1C1C]/80 text-base leading-relaxed mb-8 flex-grow italic relative z-10">
                  "{review.text}"
                </p>

                <div className="flex items-center gap-4 border-t border-[#F4A700]/10 pt-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B1A1A] to-[#6B1010] flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1C1C1C] text-lg">{review.name}</h4>
                    <p className="text-[#5C4A2A]/50 text-xs font-semibold uppercase tracking-wider">
                      {review.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 text-[#8B1A1A] font-bold hover:gap-4 transition-all duration-300 group"
          >
            <WhatsAppIcon size={16} className="fill-current" />
            Join our 200+ happy customers on WhatsApp
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}