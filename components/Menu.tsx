import React, { useState } from 'react';
import { MenuItem, MenuCategory } from '../types';
import { Plus, X } from 'lucide-react';

const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: 'a1',
    name: 'Texas Rose Onion',
    description: 'A colossal onion, battered, fried and served with our spicy dipping sauce.',
    price: 9.99,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1619860860774-1e2e17343432?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'a2',
    name: 'Loaded Potato Skins',
    description: 'Topped with melted cheese, crispy bacon bits and green onions. Served with sour cream.',
    price: 11.99,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1606131731446-5568d87113aa?auto=format&fit=crop&w=400&q=80'
  },
  
  // Steaks
  {
    id: 's1',
    name: 'Texas Ribeye',
    description: 'Rich, juicy and full-flavored with generous marbling throughout. 12oz.',
    price: 28.99,
    category: 'Steaks',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=400&q=80',
    popular: true,
    requiresTemperature: true
  },
  {
    id: 's2',
    name: 'New York Strip',
    description: 'A steakhouse classic, tender and full of flavor. 10oz.',
    price: 26.99,
    category: 'Steaks',
    image: 'https://images.unsplash.com/photo-1558030006-450671933755?auto=format&fit=crop&w=400&q=80',
    requiresTemperature: true
  },
  {
    id: 's3',
    name: 'Filet Mignon',
    description: 'Our most tender cut of beef. 8oz, wrapped in bacon.',
    price: 34.99,
    category: 'Steaks',
    image: 'https://images.unsplash.com/photo-1504951027133-d9d968537a71?auto=format&fit=crop&w=400&q=80',
    requiresTemperature: true
  },

  // Entrees
  {
    id: 'e1',
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon grilled to perfection, served with lemon butter.',
    price: 22.99,
    category: 'Entrees',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'e2',
    name: 'BBQ Ribs',
    description: 'Fall-off-the-bone tender ribs slathered in our house BBQ sauce.',
    price: 24.99,
    category: 'Entrees',
    image: 'https://images.unsplash.com/photo-1544025162-d76690b67f11?auto=format&fit=crop&w=400&q=80',
    popular: true
  },
  {
    id: 'e3',
    name: 'The Bubba Burger',
    description: 'A fan favorite! Topped with bacon, cheddar, and our signature BBQ sauce.',
    price: 14.99,
    category: 'Entrees',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80'
  },

  // Sides
  {
    id: 'sd1',
    name: 'Baked Potato',
    description: 'Loaded with butter, sour cream, cheese, bacon and chives.',
    price: 5.99,
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1630138545869-7c858488e367?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'sd2',
    name: 'Steakhouse Fries',
    description: 'Thick cut, seasoned fries.',
    price: 4.99,
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=400&q=80'
  },
  
  // Desserts
  {
    id: 'd1',
    name: 'New York Cheesecake',
    description: 'Creamy cheesecake on a graham cracker crust with strawberry topping.',
    price: 7.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=400&q=80'
  },
  
  // Drinks
  {
    id: 'dr1',
    name: 'Iced Tea',
    description: 'Freshly brewed southern style sweet or unsweet tea.',
    price: 2.99,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80'
  }
];

const categories: MenuCategory[] = ['Appetizers', 'Steaks', 'Entrees', 'Sides', 'Desserts', 'Drinks'];

interface MenuProps {
  onAddToCart: (item: MenuItem, quantity: number, temperature?: string) => void;
}

export const Menu: React.FC<MenuProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Steaks');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [temperature, setTemperature] = useState<string>('Medium');

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  const handleOpenCustomization = (item: MenuItem) => {
    if (item.requiresTemperature) {
      setSelectedItem(item);
      setTemperature('Medium');
    } else {
      onAddToCart(item, 1);
    }
  };

  const handleConfirmCustomization = () => {
    if (selectedItem) {
      onAddToCart(selectedItem, 1, temperature);
      setSelectedItem(null);
    }
  };

  return (
    <section id="menu" className="py-20 bg-stone-900 text-brand-tan relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-western text-4xl md:text-5xl text-white mb-4">Our Menu</h2>
          <p className="font-slab text-gray-400">Authentic flavors from the heart of Texas</p>
          <div className="w-24 h-1 bg-brand-red mx-auto mt-6"></div>
        </div>

        {/* Category Navigation */}
        <div className="flex overflow-x-auto pb-4 mb-8 justify-start md:justify-center gap-2 no-scrollbar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-t-lg font-western tracking-wider text-lg transition-all duration-200 border-b-4 flex-shrink-0 ${
                activeCategory === category
                  ? 'bg-stone-800 text-brand-red border-brand-red'
                  : 'bg-transparent text-gray-500 border-transparent hover:text-white hover:bg-stone-800/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-stone-800 rounded-lg overflow-hidden group hover:shadow-2xl hover:shadow-black/50 transition-all duration-300 border border-stone-700 flex flex-col">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {item.popular && (
                    <div className="absolute top-2 right-2 bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-md">
                        Popular
                    </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <h3 className="font-western text-2xl text-white drop-shadow-md">{item.name}</h3>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-gray-400 text-sm font-slab leading-relaxed mb-4 flex-1">
                  {item.description}
                </p>
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-stone-700">
                  <span className="font-bold text-2xl text-brand-red font-slab">${item.price.toFixed(2)}</span>
                  <button 
                    onClick={() => handleOpenCustomization(item)}
                    className="flex items-center gap-2 bg-brand-tan text-brand-brown hover:bg-white px-4 py-2 rounded font-bold uppercase tracking-wider text-xs transition-colors"
                  >
                    <Plus size={16} /> Add to Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customization Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedItem(null)}></div>
          <div className="relative bg-white rounded-lg w-full max-w-md p-6 shadow-2xl animate-scale-in">
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black"
            >
              <X size={24} />
            </button>
            
            <h3 className="font-western text-2xl text-brand-brown mb-2">{selectedItem.name}</h3>
            <p className="text-gray-500 text-sm mb-6">{selectedItem.description}</p>
            
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">Select Cooking Preference</label>
              <div className="space-y-2">
                {['Rare', 'Medium Rare', 'Medium', 'Medium Well', 'Well Done'].map((temp) => (
                  <label key={temp} className="flex items-center gap-3 p-3 border rounded cursor-pointer hover:bg-brand-cream transition-colors">
                    <input 
                      type="radio" 
                      name="temperature" 
                      value={temp} 
                      checked={temperature === temp}
                      onChange={(e) => setTemperature(e.target.value)}
                      className="text-brand-red focus:ring-brand-red"
                    />
                    <span className="font-slab font-medium text-gray-800">{temp}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setSelectedItem(null)}
                className="flex-1 py-3 rounded text-gray-600 font-bold uppercase tracking-wider hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmCustomization}
                className="flex-1 bg-brand-red text-white py-3 rounded font-bold uppercase tracking-wider hover:bg-red-800 transition"
              >
                Add to Cart - ${selectedItem.price.toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};