import React, { useState } from 'react';
import { Menu, X, Phone, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartItemCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartItemCount, onOpenCart }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="bg-brand-brown text-white shadow-lg sticky top-0 z-40 border-b-4 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="font-western text-2xl sm:text-3xl tracking-wider text-brand-tan">
              LONE STAR
            </span>
            <span className="hidden sm:block text-xs uppercase tracking-widest text-brand-red font-bold bg-white px-1 rounded">Steakhouse</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:bg-brand-red px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 font-slab"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
             <button 
                onClick={onOpenCart}
                className="relative p-2 text-brand-tan hover:text-white transition-colors"
             >
                <ShoppingBag size={24} />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brand-red rounded-full">
                    {cartItemCount}
                  </span>
                )}
             </button>

             <a href="tel:9075627827" className="hidden md:flex items-center gap-2 bg-brand-red hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-bold transition">
                <Phone size={16} />
                <span>(907) 562-7827</span>
             </a>

             <div className="flex md:hidden">
              <button
                onClick={toggleMenu}
                type="button"
                className="bg-brand-brown inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-brand-red focus:outline-none"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
             </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-brand-brown border-t border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:bg-brand-red block px-3 py-2 rounded-md text-base font-medium font-slab"
              >
                {link.name}
              </a>
            ))}
             <a href="tel:9075627827" className="flex items-center gap-2 text-brand-tan hover:text-white px-3 py-2">
                <Phone size={16} />
                <span>Call Us: (907) 562-7827</span>
             </a>
          </div>
        </div>
      )}
    </nav>
  );
};