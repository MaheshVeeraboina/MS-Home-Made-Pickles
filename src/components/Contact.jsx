import { MapPin, Clock, ExternalLink } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE = '919704942983';
const whatsappUrl = `https://wa.me/${PHONE}?text=Hi!%20I%20want%20to%20order%20pickles`;

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#FDF6EC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-black/5 border border-[#F4A700]/10">
          <div className="grid lg:grid-cols-2">
            {/* Contact Info */}
            <div className="p-8 md:p-16 lg:border-r border-gray-100">
              <h2 className="font-serif text-4xl font-bold text-[#1C1C1C] mb-8">Visit Our Kitchen</h2>
              
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#FDF6EC] flex items-center justify-center text-[#8B1A1A] flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1C1C1C] mb-2">Our Location</h3>
                    <p className="text-[#5C4A2A]/70 leading-relaxed">
                      Sri Rama Colony, Kavuri Hills, Madhapur,<br />
                      Hyderabad, Telangana 500081
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#FDF6EC] flex items-center justify-center text-[#8B1A1A] flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1C1C1C] mb-2">Business Hours</h3>
                    <p className="text-[#5C4A2A]/70 leading-relaxed font-bold text-[#25D366]">
                      Open 24 Hours
                    </p>
                    <p className="text-[#5C4A2A]/50 text-xs mt-1">
                      Pickups available anytime by appointment
                    </p>
                  </div>
                </div>
              </div>

              {/* Platform badges */}
              <div className="mt-12 mb-10">
                <h3 className="text-sm font-bold text-[#1C1C1C] mb-3">Also find us on</h3>
                <div className="flex gap-3">
                  <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 font-bold text-xs px-4 py-2 rounded-xl">
                    Zomato
                    <ExternalLink size={10} />
                  </div>
                  <div className="flex items-center gap-2 bg-orange-50 border border-orange-100 text-orange-600 font-bold text-xs px-4 py-2 rounded-xl">
                    Magicpin
                    <ExternalLink size={10} />
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white py-5 rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#25D366]/30 hover:-translate-y-1 active:translate-y-0"
              >
                <WhatsAppIcon size={22} className="fill-current" />
                Message us to Order
              </a>
            </div>

            {/* Map */}
            <div className="h-[400px] lg:h-auto min-h-[400px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60902.242559620856!2d78.31791564863279!3d17.441030300000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb912f084acb19%3A0x4d5f696aa0712b2b!2sSiri%20Sri%20Priya%20Pickles!5e0!3m2!1sen!2sin!4v1777266768898!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Siri Sri Priya Pickles location on Google Maps — Madhapur, Hyderabad"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}