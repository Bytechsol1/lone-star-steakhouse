import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, Bike, Store } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (cartId: string) => void;
  onUpdateQuantity: (cartId: string, delta: number) => void;
}

export const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemoveItem, onUpdateQuantity }) => {
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'success'>('cart');

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const deliveryFee = orderType === 'delivery' ? 5.99 : 0;
  const total = subtotal + tax + deliveryFee;

  if (!isOpen) return null;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-stone-100 shadow-xl flex flex-col h-full animate-slide-in">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-brand-brown text-white border-b-4 border-brand-red">
            <div className="flex items-center gap-2">
              <ShoppingBag className="text-brand-tan" />
              <h2 className="text-xl font-western tracking-wide">Your Order</h2>
            </div>
            <button onClick={onClose} className="text-brand-tan hover:text-white transition">
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 && checkoutStep !== 'success' ? (
              <div className="text-center py-12 text-gray-500 font-slab">
                <ShoppingBag size={48} className="mx-auto mb-4 opacity-20" />
                <p className="text-lg">Your cart is empty.</p>
                <button onClick={onClose} className="mt-4 text-brand-red font-bold hover:underline">
                  Start Ordering
                </button>
              </div>
            ) : checkoutStep === 'cart' ? (
              <>
                {/* Order Type Toggle */}
                <div className="flex bg-white p-1 rounded-lg shadow-sm mb-6 font-slab font-bold text-sm">
                  <button 
                    onClick={() => setOrderType('pickup')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded transition-colors ${orderType === 'pickup' ? 'bg-brand-brown text-white' : 'text-gray-500 hover:bg-gray-100'}`}
                  >
                    <Store size={16} /> Pickup
                  </button>
                  <button 
                    onClick={() => setOrderType('delivery')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded transition-colors ${orderType === 'delivery' ? 'bg-brand-brown text-white' : 'text-gray-500 hover:bg-gray-100'}`}
                  >
                    <Bike size={16} /> Delivery
                  </button>
                </div>

                {/* Items List */}
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.cartId} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex gap-4">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-western text-lg text-brand-brown">{item.name}</h4>
                          <span className="font-slab font-bold text-brand-red">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        {item.selectedTemperature && (
                          <p className="text-xs text-gray-500 font-slab">Cooked: {item.selectedTemperature}</p>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 bg-gray-100 rounded px-2 py-1">
                            <button 
                              onClick={() => onUpdateQuantity(item.cartId, -1)}
                              className="text-gray-500 hover:text-brand-red w-4 text-center font-bold"
                            >-</button>
                            <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQuantity(item.cartId, 1)}
                              className="text-gray-500 hover:text-brand-red w-4 text-center font-bold"
                            >+</button>
                          </div>
                          <button 
                            onClick={() => onRemoveItem(item.cartId)}
                            className="text-gray-400 hover:text-red-600 transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 space-y-2 font-slab text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  {orderType === 'delivery' && (
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery Fee</span>
                      <span>${deliveryFee.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 mt-2 flex justify-between font-bold text-lg text-brand-brown">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </>
            ) : checkoutStep === 'details' ? (
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4 font-slab">
                <h3 className="font-western text-2xl text-brand-brown mb-4">Contact Info</h3>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                  <input required type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number</label>
                  <input required type="tel" className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none" />
                </div>
                {orderType === 'delivery' && (
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Delivery Address</label>
                    <textarea required rows={3} className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none"></textarea>
                  </div>
                )}
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Payment Method</label>
                   <select className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none">
                     <option>Credit Card (Pay at pickup/delivery)</option>
                     <option>Cash</option>
                   </select>
                </div>
              </form>
            ) : (
              <div className="text-center py-12 animate-fade-in">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Store size={40} />
                </div>
                <h3 className="font-western text-3xl text-brand-brown mb-2">Order Placed!</h3>
                <p className="text-gray-600 font-slab mb-8">
                  Thank you for dining with Lone Star Steakhouse. Your {orderType} order will be ready in approximately 30-45 minutes.
                </p>
                <button 
                  onClick={() => {
                    setCheckoutStep('cart');
                    onClose(); // In a real app, this would clear cart
                  }}
                  className="bg-brand-brown text-white px-8 py-3 rounded font-bold uppercase tracking-wider hover:bg-brand-red transition"
                >
                  Back to Home
                </button>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {items.length > 0 && checkoutStep !== 'success' && (
            <div className="p-6 bg-white border-t border-gray-200">
              {checkoutStep === 'cart' ? (
                <button 
                  onClick={() => setCheckoutStep('details')}
                  className="w-full bg-brand-red text-white py-4 rounded font-bold uppercase tracking-widest hover:bg-red-800 transition shadow-lg"
                >
                  Checkout • ${total.toFixed(2)}
                </button>
              ) : (
                <div className="flex gap-4">
                  <button 
                    onClick={() => setCheckoutStep('cart')}
                    className="flex-1 bg-gray-200 text-gray-800 py-4 rounded font-bold uppercase tracking-widest hover:bg-gray-300 transition"
                  >
                    Back
                  </button>
                  <button 
                    form="checkout-form"
                    type="submit"
                    className="flex-1 bg-brand-red text-white py-4 rounded font-bold uppercase tracking-widest hover:bg-red-800 transition shadow-lg"
                  >
                    Place Order
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};