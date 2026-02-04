import React from 'react';

export const Gallery: React.FC = () => {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80",
      alt: "Restaurant Exterior at Night",
      span: "col-span-1 md:col-span-2 row-span-2"
    },
    {
      src: "https://images.unsplash.com/photo-1546241072-48010ad2862c?auto=format&fit=crop&w=600&q=80",
      alt: "Signature Ribeye Steak",
      span: "col-span-1 row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
      alt: "Restaurant Interior Ambiance",
      span: "col-span-1 row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=600&q=80",
      alt: "Happy Customers Dining",
      span: "col-span-1 row-span-2"
    },
    {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80",
      alt: "Premium Cocktails",
      span: "col-span-1 row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80",
      alt: "Delicious Plating",
      span: "col-span-1 md:col-span-2 row-span-1"
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
           <h2 className="font-western text-4xl text-brand-brown mb-2">Gallery</h2>
           <p className="text-gray-600 font-slab">A glimpse into the Lone Star experience</p>
           <div className="w-24 h-1 bg-brand-red mx-auto mt-4"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
            {images.map((img, index) => (
                <div key={index} className={`relative overflow-hidden rounded-lg shadow-md group ${img.span}`}>
                    <img 
                        src={img.src} 
                        alt={img.alt} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};