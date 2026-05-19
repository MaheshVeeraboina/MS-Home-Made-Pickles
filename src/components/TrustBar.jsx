import { useEffect, useRef } from 'react';

const items = [
  '🏡  Homemade with Love',
  '✦',
  '🌿  No Artificial Preservatives',
  '✦',
  '🧄  Fresh Spices & Garlic',
  '✦',
  '📦  Delivered Across Karimnagar & Telangana',
  '✦',
  '⭐  4.8 Google Rating',
  '✦',
  '🫙  Traditional Village Recipes',
  '✦',
  '✅  Available on Zomato & Magicpin',
  '✦',
  '🛒  200+ Happy Families',
];

export default function TrustBar() {
  const scrollerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.setAttribute('data-animated', 'true');
    const inner = scroller.querySelector('.trust-inner');
    if (!inner) return;
    const content = Array.from(inner.children);
    content.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      inner.appendChild(clone);
    });
  }, []);

  return (
    <div className="w-full bg-[#8B1A1A] overflow-hidden relative">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#8B1A1A] to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#8B1A1A] to-transparent z-10 pointer-events-none" />

      <div
        ref={scrollerRef}
        className="py-3 overflow-hidden"
        role="marquee"
        aria-label="Trust badges scrolling"
      >
        <div className="trust-inner flex items-center w-max gap-0">
          {items.map((item, i) => (
            <span
              key={i}
              className={`flex items-center gap-0 text-sm md:text-base font-medium text-white/90 whitespace-nowrap px-6 ${
                item === '✦'
                  ? 'text-[#F4A700]/40 text-lg leading-none'
                  : ''
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        [data-animated='true'] .trust-inner {
          animation: trust-scroll 40s linear infinite;
        }
        @keyframes trust-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          [data-animated='true'] .trust-inner {
            animation: none;
          }
        }
        @media (max-width: 767px) {
          [data-animated='true'] .trust-inner {
            overflow-x: auto;
            scrollbar-width: none;
          }
          [data-animated='true'] .trust-inner::-webkit-scrollbar {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}