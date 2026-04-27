import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How long do your pickles stay fresh?',
    answer: 'Our pickles are naturally preserved with salt, oil, and spices — no artificial additives. Stored in a cool, dry place away from moisture, they stay fresh for 3–6 months. Refrigeration extends freshness further. Always use a dry spoon when serving.',
  },
  {
    question: 'Are your pickles made hygienically?',
    answer: 'Yes. We follow strict hygiene practices in our home kitchen — dry utensils, clean hands, proper sealing, and sanitised storage. Every batch is made fresh. We take food safety as seriously as taste.',
  },
  {
    question: 'Which areas do you deliver to?',
    answer: 'We deliver across Madhapur, Jubilee Hills, Gachibowli, Kondapur, and most areas of Hyderabad — Secunderabad, Banjara Hills, and beyond. Message us with your location and we\'ll confirm delivery availability.',
  },
  {
    question: 'Can I order in bulk or for my restaurant?',
    answer: 'Absolutely. We accept bulk orders for events, restaurants, mess operators, caterers, and corporate gifting. Prices are adjusted favourably for volume. Contact us on WhatsApp to discuss your requirements.',
  },
  {
    question: 'Do you offer cash on delivery?',
    answer: 'Yes for local orders within Hyderabad. UPI (Google Pay, PhonePe, Paytm) is accepted for all orders. Online payment confirmation is required for orders outside our immediate delivery zone.',
  },
  {
    question: 'Are you available on Zomato or Magicpin?',
    answer: 'Yes! Find us on both Zomato and Magicpin for quick delivery. Ordering directly via WhatsApp ensures you get the freshest batch, wider product selection, and often better pricing.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#F4A700] text-sm font-bold tracking-widest uppercase mb-3">
            Help Centre
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1C1C] mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-[#5C4A2A]/60 text-base">
            Everything you need to know before ordering
          </p>
        </motion.div>

        {/* FAQ list */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                className="bg-[#FDF6EC]/50 rounded-2xl border border-[#F4A700]/10 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1A1A]/30 rounded-2xl transition-colors"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={`font-serif font-bold text-base sm:text-lg transition-colors duration-200 ${
                      isOpen ? 'text-[#8B1A1A]' : 'text-[#1C1C1C]'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#5C4A2A]/50 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[#5C4A2A]/80 text-sm sm:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}