import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE = '918309358319';

const whatsappUrl = `https://wa.me/${PHONE}?text=Hi!%20I%20want%20to%20order%20pickles`;

const navLinks = [
  { name: 'Products', href: '#products' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Story', href: '#story' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track which section is in view
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection('#' + entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -70% 0px' }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.querySelector(href);
      if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[10000] transition-all duration-700 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-black/[0.04] border-b border-[#F4A700]/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden bg-black flex items-center justify-center group-hover:scale-105 transition-all duration-500 shadow-xl shadow-black/20 border-2 border-[#F4A700]">
                  <img src="/images/logo.svg" alt="MS Pickles Logo" className="w-full h-full object-cover p-1" />
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-full bg-[#F4A700]/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 scale-125" />
              </div>
              <div className="hidden sm:block">
                <span className="font-serif font-bold text-lg text-[#8B1A1A] leading-none tracking-tight block">
                  M.S Homemade
                </span>
                <span className="text-[10px] text-[#5C4A2A]/70 font-semibold tracking-[0.2em] uppercase block mt-0.5">
                  Authentic Pickles & Foods
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                      isActive
                        ? 'text-[#8B1A1A]'
                        : 'text-[#1C1C1C]/60 hover:text-[#8B1A1A]'
                    }`}
                  >
                    {link.name}
                    {/* Active indicator — golden underline */}
                    <span
                      className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-gradient-to-r from-[#F4A700] to-[#E09200] transition-all duration-300 ${
                        isActive ? 'w-6' : 'w-0 group-hover:w-4'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex items-center gap-2 bg-gradient-to-r from-[#25D366] to-[#20C05C] text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-[#25D366]/30 hover:-translate-y-0.5 active:translate-y-0 overflow-hidden group"
              >
                {/* Shimmer effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
                <WhatsAppIcon size={15} className="fill-current relative z-10" />
                <span className="relative z-10">Order Now</span>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300 active:scale-95 ${
                scrolled
                  ? 'bg-[#8B1A1A]/5 text-[#8B1A1A]'
                  : 'bg-white/50 backdrop-blur-sm text-[#1C1C1C]'
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        ref={menuRef}
        className={`fixed inset-0 z-[10001] lg:hidden transition-all duration-500 ease-out ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-md transition-opacity duration-500 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMenuOpen(false)}
        />
        {/* Panel */}
        <div
          className={`absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl shadow-black/20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Panel Header — with decorative pattern */}
          <div className="relative px-6 pt-6 pb-5 border-b border-gray-100 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#8B1A1A] to-[#6B1010]" />
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23F4A700' fill-opacity='1'%3E%3Ccircle cx='3' cy='3' r='1.5'/%3E%3C/g%3E%3C/svg%3E")`,
            }} />
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-black flex items-center justify-center shadow-lg shadow-black/20 border-2 border-[#F4A700]">
                  <img src="/images/logo.svg" alt="MS Pickles Logo" className="w-full h-full object-cover p-0.5" />
                </div>
                <div>
                  <span className="font-serif font-bold text-white text-lg block">M.S Homemade</span>
                  <span className="text-[10px] text-white/60 font-semibold tracking-[0.2em] uppercase">Pickles & Spices</span>
                </div>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                aria-label="Close menu"
              >
                <X size={16} className="text-white" />
              </button>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex-1 px-4 py-6 space-y-1">
            {navLinks.map((link, i) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-[#8B1A1A]/8 text-[#8B1A1A] font-semibold'
                      : 'text-[#1C1C1C]/80 font-medium hover:bg-[#FDF6EC] hover:text-[#8B1A1A]'
                  }`}
                  style={{
                    transitionDelay: menuOpen ? `${i * 50 + 100}ms` : '0ms',
                    transform: menuOpen ? 'translateX(0)' : 'translateX(20px)',
                    opacity: menuOpen ? 1 : 0,
                  }}
                >
                  <span>{link.name}</span>
                  <ChevronRight size={14} className={`transition-all duration-300 ${isActive ? 'opacity-100 text-[#8B1A1A]' : 'opacity-0'}`} />
                </a>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="p-6 border-t border-gray-100 bg-[#FAFAFA]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full bg-gradient-to-r from-[#25D366] to-[#20C05C] text-white py-4 rounded-2xl font-semibold transition-all duration-300 shadow-lg shadow-[#25D366]/20 hover:shadow-[#25D366]/35 active:scale-[0.98]"
            >
              <WhatsAppIcon size={16} className="fill-current" />
              Order on WhatsApp
            </a>
            <p className="text-center text-xs text-[#5C4A2A]/40 mt-3">
              Karimnagar, Telangana · Home Made
            </p>
          </div>
        </div>
      </div>
    </>
  );
}