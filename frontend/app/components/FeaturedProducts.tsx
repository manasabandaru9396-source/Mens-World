'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth } from '../contexts/AuthContext';
import { fetchCategory } from '@/lib/api';

const FeaturedProducts = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { addItem, openCart } = useCart();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<number | null>(null);

  React.useEffect(() => {
    async function loadFeatured() {
      try {
        setLoading(true);
        const data = await fetchCategory('collections');
        setProducts(data.products.slice(0, 6)); // Show first 6 featured
        setError(null);
      } catch (err) {
        console.error('Failed to load featured products:', err);
        setError('Failed to load featured products');
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  const handleAddToCart = (product: any) => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    const priceNumber = parseInt(product.price.replace(/[^0-9]/g, ''));
    addItem({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: priceNumber,
      image: product.image,
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
    openCart();
  };

  const handleToggleWishlist = (product: any) => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: parseInt(product.price.replace(/[^0-9]/g, '')),
        image: product.image,
        category: product.category || 'luxury-watches',
        slug: product.name.toLowerCase().replace(/\s+/g, '-'),
      });
    }
  };

  const handleViewAll = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAuthenticated) {
      router.push('/category/collections');
    } else {
      router.push('/login');
    }
  };

  if (loading) return (
    <div className="py-24 bg-royal-black text-center">
      <div className="inline-block w-8 h-8 border-2 border-royal-gold border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (error) return null;

  return (
    <section id="featured" className="py-24 bg-royal-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <span className="text-royal-gold text-sm uppercase tracking-widest mb-4 block">Premium Selection</span>
            <h2 className="section-title text-white">Featured Products</h2>
          </div>
          <button 
            onClick={handleViewAll}
            className="mt-4 md:mt-0 text-royal-gold hover:text-royal-goldlight transition-colors flex items-center gap-2"
          >
            <span className="text-sm uppercase tracking-wider">View All</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="card-royal rounded-lg overflow-hidden group">
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Badge */}
                {product.badge && (
                  <div className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded ${
                    product.badge === 'Sale' 
                      ? 'bg-red-500/90 text-white' 
                      : product.badge === 'New'
                      ? 'bg-green-500/90 text-white'
                      : 'bg-royal-gold text-royal-black'
                  }`}>
                    {product.badge}
                  </div>
                )}

                {/* Quick Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleToggleWishlist(product)}
                    className={`p-2 bg-royal-black/80 backdrop-blur-sm rounded-full transition-colors ${
                      isInWishlist(product.id) 
                        ? 'text-red-400 hover:text-red-300' 
                        : 'text-white hover:text-royal-gold'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Add to Cart Button - Shows on Hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="w-full btn-royal flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {addedId === product.id ? 'Added!' : 'Add to Cart'}
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3 h-3 fill-royal-gold text-royal-gold" />
                  <span className="text-xs text-royal-gold">{product.rating}</span>
                </div>
                <p className="text-xs text-white/50 uppercase tracking-wider mb-1">{product.brand}</p>
                <h3 className="text-white font-medium mb-2 group-hover:text-royal-gold transition-colors">{product.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-royal-gold font-semibold">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-white/40 line-through text-sm">{product.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
