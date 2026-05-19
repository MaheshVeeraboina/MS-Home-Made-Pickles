import { MapPin, Phone, ExternalLink } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE = '918309358319';
const DISPLAY_PHONE = '83093 58319';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Products', href: '#products' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Our Story', href: '#story' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact Us', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${PHONE}?text=Hi!%20I%20want%20to%20order%20pickles`;

  return (
    <footer className="bg-[#1C1C1C] text-white pt-20 pb-10 overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#8B1A1A] via-[#F4A700] to-[#8B1A1A]" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#8B1A1A] rounded-full blur-[150px] opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-black flex items-center justify-center shadow-lg shadow-black/20 border-2 border-[#F4A700]">
                <img src="/images/logo.svg" alt="MS Pickles Logo" className="w-full h-full object-cover p-1" />
              </div>
              <div>
                <span className="block font-serif font-bold text-lg text-white leading-none">M.S Homemade</span>
                <span className="text-[10px] text-white/40 font-semibold tracking-[0.2em] uppercase mt-1 block">Pickles & Spices</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-xs">
              Handcrafting the finest non-veg and veg pickles in Karimnagar using traditional family recipes passed down through generations.
            </p>
            <div className="flex gap-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all duration-300">
                <WhatsAppIcon size={18} className="fill-current" />
              </a>
              <a href="https://www.instagram.com/ms_homemade_pickles/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#dc2743] hover:text-white transition-all duration-300 cursor-pointer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Navigation</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/50 hover:text-[#F4A700] text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8B1A1A] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2 lg:pl-10">
            <h4 className="font-serif text-lg font-bold mb-6">Get in Touch</h4>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="text-[#F4A700] flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed">
                    6-1-30, opposite Vk Residency, Ashoknagar,<br />
                    Karimnagar, Telangana 505001
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="text-[#F4A700] flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <p className="text-white/50 text-sm">
                    {DISPLAY_PHONE}
                  </p>
                </div>
              </div>
              
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <p className="text-[#F4A700] font-bold text-sm mb-2">Order Fast</p>
                <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-4">Direct to Kitchen</p>
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl text-xs font-bold hover:shadow-lg hover:shadow-[#25D366]/20 transition-all"
                >
                  <WhatsAppIcon size={14} className="fill-current" />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © {currentYear} M.S Homemade Pickles. All rights reserved.
          </p>
          <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] font-bold">
            Handcrafted with ❤️ in Karimnagar
          </p>
        </div>
      </div>
    </footer>
  );
}