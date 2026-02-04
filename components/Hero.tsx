import React from 'react';
import { ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div id="home" className="relative h-[80vh] min-h-[600px] flex items-center justify-center bg-black">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-60 bg-cover bg-center bg-no-repeat"
        style={{
            backgroundImage: 'url("https://picsum.photos/id/431/1920/1080")', // Coffee/Texture-like dark image suitable for steakhouse vibe or use meat image
            // Alternative generic steakhouse image if specific ID fails:
            // backgroundImage: 'url("https://images.unsplash.com/photo-1544025162-d76690b67f11?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")' 
        }}
      >
        <img 
            src="https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Steak on grill" 
            className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6 inline-block border-y-2 border-brand-red py-2 px-6 bg-black/50 backdrop-blur-sm">
            <span className="text-brand-tan uppercase tracking-[0.3em] text-sm md:text-base font-bold">Est. Anchorage, AK</span>
        </div>
        <h1 className="font-western text-5xl md:text-7xl lg:text-8xl text-white mb-6 drop-shadow-lg">
          Texas Style<br/>
          <span className="text-brand-red">Big Taste</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-10 font-slab font-light max-w-2xl mx-auto leading-relaxed shadow-black drop-shadow-md">
          Forged in steel, heated with fire. We stake our reputation on steak.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#menu" className="bg-brand-red hover:bg-red-800 text-white px-8 py-4 rounded-sm font-bold uppercase tracking-wider transition-all transform hover:scale-105 border-2 border-transparent shadow-lg">
            View Our Menu
            </a>
            <a href="#contact" className="bg-transparent hover:bg-white hover:text-brand-brown text-white px-8 py-4 rounded-sm font-bold uppercase tracking-wider transition-all border-2 border-white">
            Find Us
            </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white">
        <a href="#about" aria-label="Scroll down">
            <ChevronDown size={40} />
        </a>
      </div>
    </div>
  );
};