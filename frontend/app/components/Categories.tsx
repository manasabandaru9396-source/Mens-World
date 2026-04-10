'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Category {
  id: number;
  name: string;
  itemCount: string;
  image: string;
  slug: string;
}

const categories: Category[] = [
  {
    id: 1,
    name: 'Royal Suits',
    itemCount: '20+ Premium Suits',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop',
    slug: 'royal-suits'
  },
  {
    id: 2,
    name: 'Luxury Watches',
    itemCount: '20+ Timepieces',
    image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ad5?q=80&w=800&auto=format&fit=crop',
    slug: 'luxury-watches'
  },
  {
    id: 3,
    name: 'Fine Footwear',
    itemCount: '20+ Handcrafted Pairs',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop',
    slug: 'fine-footwear'
  },
  {
    id: 4,
    name: 'Premium Fragrances',
    itemCount: '20+ Elite Scents',
    image: 'https://images.unsplash.com/photo-1583467623306-f460d3d5f884?q=80&w=800&auto=format&fit=crop',
    slug: 'premium-fragrances'
  },
  {
    id: 5,
    name: 'Shirts',
    itemCount: '20+ Premium Shirts',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop',
    slug: 'shirts'
  },
  {
    id: 6,
    name: 'Pants',
    itemCount: '20+ Premium Pants',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop',
    slug: 'pants'
  },
  {
    id: 7,
    name: 'All Collections',
    itemCount: '100+ Total Items',
    image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=800&auto=format&fit=crop',
    slug: 'collections'
  }
];

const Categories = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const handleExplore = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    if (isAuthenticated) {
      router.push(`/category/${slug}`);
    } else {
      router.push('/login');
    }
  };

  return (
    <section id="collections" className="py-24 bg-royal-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-royal-gold text-sm uppercase tracking-widest mb-4 block">Curated For You</span>
          <h2 className="section-title text-white mb-4">Shop By Category</h2>
          <div className="ornament mx-auto" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group relative overflow-hidden rounded-lg"
            >
              {/* Image Link */}
              <button 
                onClick={(e) => handleExplore(e, category.slug)} 
                className="block w-full aspect-[3/4] overflow-hidden text-left"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </button>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-royal-black via-royal-black/40 to-transparent pointer-events-none" />

              {/* Content Container */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-lg font-serif text-white mb-1 pointer-events-none">{category.name}</h3>
                <p className="text-royal-gold/80 text-xs mb-4 pointer-events-none uppercase tracking-wider">{category.itemCount}</p>
                
                <button 
                  onClick={(e) => handleExplore(e, category.slug)}
                  className="inline-flex items-center gap-2 text-white/70 hover:text-royal-gold transition-colors"
                >
                  <span className="text-xs uppercase tracking-widest">Explore</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Hover Border */}
              <div className="absolute inset-0 border border-royal-gold/0 group-hover:border-royal-gold/50 transition-colors duration-500 rounded-lg pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
