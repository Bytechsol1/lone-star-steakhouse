import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-brand-cream relative overflow-hidden">
        {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-4 border-t-4 border-brand-brown/20 -translate-x-4 -translate-y-4"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-4 border-b-4 border-brand-brown/20 translate-x-4 translate-y-4"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="relative">
                <div className="absolute inset-0 border-2 border-brand-red transform translate-x-4 translate-y-4"></div>
                <img 
                    src="https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Interior of Lone Star Steakhouse" 
                    className="relative z-10 w-full h-[400px] object-cover shadow-xl"
                />
            </div>
          </div>
          
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="font-western text-4xl text-brand-brown mb-4">A Trusted Brand</h2>
            <div className="w-20 h-1 bg-brand-red mb-6"></div>
            
            <p className="text-gray-700 leading-relaxed font-slab">
              Long before there were big brands - on the sides of your shoes and grills on your cars - there were small brands. No bigger than a few inches wide. Forged in steel, heated with fire and seared into the hind of cattle. A brand stood for the quality of product and a consistent commitment to excellence.
            </p>
            <p className="text-gray-700 leading-relaxed font-slab font-semibold">
                Bottom line. A good brand stands for trust.
            </p>
            <p className="text-gray-700 leading-relaxed font-slab">
              Lone Star Steakhouse carries on this tradition as America’s trusted brand for quality Texas-style dining delivered with a big Texas value. We stake our reputation on steak, but we also cook-up some mean chicken, salmon and ribs - delicious burgers, sandwiches, salads and sides to boot. We serve everything with a genuine smile.
            </p>
            <blockquote className="border-l-4 border-brand-red pl-4 italic text-brand-brown">
              "When you have a big heart, you don’t need to stick to a script."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};