import React from 'react';
import { MapPin, Phone, Clock, Facebook, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-stone-900 text-brand-tan border-t-8 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          
          {/* Contact Info */}
          <div>
            <h3 className="font-western text-2xl text-white mb-6">Contact Us</h3>
            <ul className="space-y-4 font-slab">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-red mt-1 shrink-0" />
                <div>
                  <p className="text-white font-bold">Lone Star Steakhouse</p>
                  <p>4810 C St</p>
                  <p>Anchorage, AK 99503</p>
                  <p className="text-sm text-gray-400 mt-1">Neighborhood: Midtown</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-red shrink-0" />
                <a href="tel:9075627827" className="hover:text-white transition">(907) 562-7827</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-red shrink-0" />
                <a href="mailto:info@lonestarsteakhouse.com" className="hover:text-white transition">Email Business</a>
              </li>
            </ul>
            <div className="mt-8">
                 <button className="bg-brand-red text-white px-6 py-2 rounded font-bold uppercase tracking-wider text-sm hover:bg-red-800 transition flex items-center gap-2">
                    <MapPin size={16} /> Get Directions
                 </button>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-western text-2xl text-white mb-6">Opening Hours</h3>
            <div className="space-y-3 font-slab">
                <div className="flex justify-between border-b border-stone-700 pb-2">
                    <span className="text-gray-300">Mon - Thu</span>
                    <span className="text-white font-bold">11:00 am - 10:00 pm</span>
                </div>
                <div className="flex justify-between border-b border-stone-700 pb-2">
                    <span className="text-gray-300">Fri - Sat</span>
                    <span className="text-white font-bold">11:00 am - 11:00 pm</span>
                </div>
                <div className="flex justify-between border-b border-stone-700 pb-2">
                    <span className="text-gray-300">Sun</span>
                    <span className="text-white font-bold">11:00 am - 10:00 pm</span>
                </div>
            </div>
            <div className="mt-6 p-4 bg-stone-800 rounded border border-stone-700">
                <p className="text-green-400 flex items-center gap-2 font-bold">
                    <Clock size={18} />
                    <span>Open for Lunch & Dinner</span>
                </p>
            </div>
          </div>

          {/* Links / Social */}
          <div>
             <h3 className="font-western text-2xl text-white mb-6">More Info</h3>
             <ul className="space-y-3 font-slab text-sm">
                <li>
                    <a href="#" className="hover:text-brand-red transition flex items-center gap-2">
                        <span className="w-1 h-1 bg-brand-red rounded-full"></span>
                        Join E-Club
                    </a>
                </li>
                <li>
                    <a href="http://www.lonestarsteakhouse.com/uploaded/dinnermenu/l_tg_ak_0615.pdfq" target="_blank" rel="noreferrer" className="hover:text-brand-red transition flex items-center gap-2">
                        <span className="w-1 h-1 bg-brand-red rounded-full"></span>
                        Full Dinner Menu (PDF)
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:text-brand-red transition flex items-center gap-2">
                        <span className="w-1 h-1 bg-brand-red rounded-full"></span>
                        Amenities: Full Bar
                    </a>
                </li>
             </ul>
             
             <div className="mt-8 pt-8 border-t border-stone-700">
                <p className="text-sm text-gray-500 mb-4">Connect With Us</p>
                <div className="flex gap-4">
                    <a href="#" className="bg-stone-800 p-2 rounded-full hover:bg-brand-red transition text-white">
                        <Facebook size={20} />
                    </a>
                    {/* Add more social icons as needed */}
                </div>
             </div>
          </div>
        </div>
      </div>
      
      <div className="bg-black py-4 text-center">
        <p className="text-stone-500 text-xs font-slab">
            © {new Date().getFullYear()} Lone Star Steakhouse & Saloon. All rights reserved.
        </p>
      </div>
    </footer>
  );
};