'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import CheckoutModal from './CheckoutModal';

const CartDrawer = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { items, isOpen, closeCart, toggleCart, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    const handleToggle = () => toggleCart();
    window.addEventListener('toggle-cart', handleToggle);
    return () => window.removeEventListener('toggle-cart', handleToggle);
  }, [toggleCart]);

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

  const handleCheckout = () => {
    if (!isAuthenticated) {
      closeCart();
      router.push('/login');
      return;
    }
    setIsCheckoutOpen(true);
    closeCart();
  };

  const handleClose = () => {
    closeCart();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
          onClick={handleClose}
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
            <ShoppingBag className="w-6 h-6 text-royal-gold" />
            <h2 className="text-xl font-serif text-white">Your Cart</h2>
            <span className="px-2 py-1 bg-royal-gold/20 text-royal-gold text-sm rounded-full">
              {totalItems} items
            </span>
          </div>
          <button
            onClick={handleClose}
            className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/50">Your cart is empty</p>
              <button
                onClick={closeCart}
                className="mt-4 text-royal-gold hover:text-royal-goldlight transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 bg-royal-dark rounded-lg border border-white/5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="text-white font-medium text-sm">{item.name}</h3>
                  <p className="text-white/50 text-xs mb-2">{item.brand}</p>
                  <p className="text-royal-gold font-semibold">{formatPrice(item.price)}</p>
                  
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center bg-royal-black rounded border border-white/10">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-white/50 hover:text-royal-gold transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-3 text-white text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-white/50 hover:text-royal-gold transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1 text-white/30 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10 bg-royal-black">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/70">Subtotal</span>
              <span className="text-white font-semibold">{formatPrice(totalPrice)}</span>
            </div>
            <p className="text-xs text-white/40 mb-4">Shipping and taxes calculated at checkout</p>
            
            <button 
              onClick={handleCheckout}
              className="w-full btn-royal mb-3"
            >
              Checkout Now
            </button>
            <button
              onClick={closeCart}
              className="w-full py-3 border border-white/20 rounded text-white/70 hover:bg-white/5 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />
    </>
  );
};

export default CartDrawer;
