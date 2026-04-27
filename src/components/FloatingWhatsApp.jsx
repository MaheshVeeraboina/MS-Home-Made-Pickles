import { useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE = '919704942983';
const whatsappUrl = `https://wa.me/${PHONE}?text=Hi!%20I%20found%20your%20website%20and%20want%20to%20know%20more%20about%20your%20pickles.`;

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[9999] group">
      {/* Tooltip */}
      <div
        className={`absolute bottom-full right-0 mb-3 bg-white text-[#1C1C1C] text-sm font-semibold px-5 py-3 rounded-2xl shadow-xl border border-gray-100 whitespace-nowrap transition-all duration-300 ${
          showTooltip
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <span className="block font-bold text-[#25D366] text-base mb-0.5">Siri Sri Priya Pickles</span>
        <span className="text-xs text-[#5C4A2A]/70">Typically replies instantly</span>
        {/* Arrow */}
        <div className="absolute bottom-0 right-8 translate-y-1/2 rotate-45 w-3 h-3 bg-white border-b border-r border-gray-100" />
      </div>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp to order pickles"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl shadow-[#25D366]/40 hover:bg-[#20bd5a] hover:shadow-[#25D366]/50 active:scale-95 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#25D366]/30 z-10"
      >
        <WhatsAppIcon size={28} className="fill-current" />
      </a>

      {/* Pulse rings */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 z-0" />
    </div>
  );
}