'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const WishlistDrawer = ({ isOpen, onClose }: WishlistDrawerProps) => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { items, removeItem, clearWishlist, itemCount } = useWishlist();
  const { addItem: addToCart, openCart } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = (item: any) => {
    if (!isAuthenticated) {
      onClose();
      router.push('/login');
      return;
    }
    addToCart({
      id: item.id,
      name: item.name,
      brand: item.brand,
      price: item.price,
      image: item.image,
    });
    onClose();
    openCart();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-royal-black border-l border-royal-gold/20 z-50 transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-royal-gold" />
            <h2 className="text-xl font-serif text-white">Your Wishlist</h2>
            <span className="px-2 py-1 bg-royal-gold/20 text-royal-gold text-sm rounded-full">
              {itemCount} items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          {items.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/50 mb-4">Your wishlist is empty</p>
              <p className="text-white/30 text-sm mb-6">Save items you love for later</p>
              <button
                onClick={onClose}
                className="text-royal-gold hover:text-royal-goldlight transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-royal-dark rounded-lg border border-white/5 group hover:border-royal-gold/30 transition-all"
                >
                  <Link href={`/category/${item.category}/${item.slug}`} onClick={onClose}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded group-hover:scale-105 transition-transform"
                    />
                  </Link>
                  <div className="flex-1">
                    <Link href={`/category/${item.category}/${item.slug}`} onClick={onClose}>
                      <h3 className="text-white font-medium text-sm hover:text-royal-gold transition-colors">{item.name}</h3>
                    </Link>
                    <p className="text-white/50 text-xs mb-2">{item.brand}</p>
                    <p className="text-royal-gold font-semibold mb-3">{formatPrice(item.price)}</p>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="flex-1 py-2 bg-royal-gold/10 hover:bg-royal-gold/20 text-royal-gold text-xs rounded transition-colors flex items-center justify-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        Add to Cart
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-white/30 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Clear Wishlist Button */}
              <div className="pt-4 border-t border-white/5">
                <button
                  onClick={clearWishlist}
                  className="w-full py-3 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                >
                  Clear Wishlist
                </button>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10 bg-royal-black">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/70">Total Value</span>
                <span className="text-white font-semibold">
                  {formatPrice(items.reduce((total, item) => total + item.price, 0))}
                </span>
              </div>
              
              <button
                onClick={onClose}
                className="w-full btn-royal flex items-center justify-center gap-2"
              >
                Continue Shopping
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default WishlistDrawer;
