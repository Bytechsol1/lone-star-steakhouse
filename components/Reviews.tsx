import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Review } from '../types';

const reviews: Review[] = [
  {
    id: '1',
    author: 'Matt S.',
    date: '03/18/2016',
    rating: 5,
    title: 'First-class',
    content: "I always enjoy my visit to Lone Star. The staff is friendly and the food is always great. The Bubba Burger is my favorite, and their brown bread loafs are delicious."
  },
  {
    id: '2',
    author: 'Refried',
    date: '12/07/2007',
    rating: 3,
    title: 'Great Salad',
    content: "I like everything about this place except it is a bit dirty. Great Salad though."
  },
  {
    id: '3',
    author: 'Jodeez',
    date: '12/18/2007',
    rating: 2,
    title: 'Used to be great!',
    content: "The last time my girlfriend and I went in.... lousy waiter... tinier steak.... nothing was the way we remembered..."
  }
];

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-western text-4xl text-brand-brown mb-4">What Folks Are Saying</h2>
          <div className="flex justify-center items-center gap-1 mb-2">
             <div className="flex text-amber-500">
                <Star fill="currentColor" size={24} />
                <Star fill="currentColor" size={24} />
                <Star fill="currentColor" size={24} />
                <Star fill="currentColor" size={24} />
                <Star size={24} />
             </div>
             <span className="ml-2 text-gray-600 font-slab">(3 Reviews)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-brand-cream p-8 rounded-lg shadow-md border-t-4 border-brand-red relative">
              <Quote className="absolute top-4 right-4 text-brand-red/20" size={40} />
              
              <div className="flex mb-4 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < review.rating ? "currentColor" : "none"} 
                    className={i < review.rating ? "text-amber-500" : "text-gray-300"}
                  />
                ))}
              </div>
              
              <h3 className="font-bold text-lg text-brand-brown mb-2">{review.title}</h3>
              <p className="text-gray-700 font-slab text-sm mb-6 italic">"{review.content}"</p>
              
              <div className="mt-auto border-t border-gray-200 pt-4 flex justify-between items-center text-xs text-gray-500 font-bold uppercase tracking-wider">
                <span>{review.author}</span>
                <span>{review.date}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
            <button className="bg-brand-brown text-white px-8 py-3 rounded hover:bg-brand-red transition font-slab font-bold">
                Write a Review
            </button>
        </div>
      </div>
    </section>
  );
};