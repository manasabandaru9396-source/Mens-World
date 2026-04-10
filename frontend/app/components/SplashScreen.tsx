'use client';

import React, { useEffect, useState } from 'react';
import { Crown, Sparkles, ShoppingBag } from 'lucide-react';

const SplashScreen = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if splash has been shown in this session
    const hasShown = sessionStorage.getItem('splashShown');
    if (hasShown) {
      setIsVisible(false);
      return;
    }

    // Mark as shown
    sessionStorage.setItem('splashShown', 'true');

    // Simulate loading
    const loadTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Shorter loading

    // Start exit animation after 1.8 seconds
    const timer = setTimeout(() => {
      setIsAnimating(true);
    }, 1800);

    // Remove from DOM after 2.2 seconds
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2200);

    return () => {
      if (loadTimer) clearTimeout(loadTimer);
      if (timer) clearTimeout(timer);
      if (removeTimer) clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-royal-black via-royal-dark to-royal-black transition-all duration-700 ${
        isAnimating ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-royal-gold/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-75" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl animate-pulse delay-150" />
      </div>

      <div className="text-center relative z-10">
        {/* Logo animation */}
        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 bg-royal-gold/20 blur-2xl rounded-full animate-pulse" />
          <div className="relative w-32 h-32 bg-gradient-to-br from-royal-gold to-royal-goldlight rounded-2xl flex items-center justify-center shadow-2xl shadow-royal-gold/30 transform rotate-12 hover:rotate-0 transition-transform duration-700">
            <Crown className="w-16 h-16 text-royal-black" />
          </div>
          
          {/* Sparkles around logo */}
          <Sparkles className="absolute -top-4 -right-4 w-6 h-6 text-royal-gold animate-bounce" />
          <Sparkles className="absolute -bottom-4 -left-4 w-6 h-6 text-royal-gold animate-bounce delay-75" />
          <Sparkles className="absolute -top-2 -left-6 w-4 h-4 text-royal-goldlight animate-bounce delay-150" />
          <Sparkles className="absolute -bottom-2 -right-6 w-4 h-4 text-royal-goldlight animate-bounce delay-300" />
        </div>
        
        <div className="overflow-hidden">
          <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-royal-gold to-royal-goldlight mb-2 animate-in slide-in-from-bottom-full duration-1000">
            MEN'S WORLD
          </h1>
          <p className="text-white/60 text-lg md:text-xl mt-2 animate-in slide-in-from-bottom-4 duration-1000 delay-200">
            Luxury Fashion for the Modern Gentleman
          </p>
        </div>
        
        {/* Loading indicator */}
        <div className="mt-8 animate-in fade-in-50 duration-1000 delay-500">
          {isLoading ? (
            <div className="flex items-center justify-center gap-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-royal-gold rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-royal-gold rounded-full animate-bounce delay-75" />
                <div className="w-2 h-2 bg-royal-gold rounded-full animate-bounce delay-150" />
              </div>
              <span className="text-white/40 text-sm">Loading your experience...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 text-green-400">
              <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-royal-black" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="text-sm">Ready</span>
            </div>
          )}
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-royal-gold/20">
          <ShoppingBag className="w-8 h-8 animate-pulse" />
        </div>
        <div className="absolute top-20 right-20 text-royal-gold/20">
          <Crown className="w-6 h-6 animate-pulse delay-75" />
        </div>
        <div className="absolute bottom-20 left-20 text-royal-gold/20">
          <Sparkles className="w-7 h-7 animate-pulse delay-150" />
        </div>
        <div className="absolute bottom-10 right-10 text-royal-gold/20">
          <ShoppingBag className="w-5 h-5 animate-pulse delay-300" />
        </div>
      </div>

      {/* Decorative Ornaments */}
      <div className="absolute top-10 left-10 w-32 h-32 border-l border-t border-royal-gold/20 rounded-tl-3xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 border-r border-b border-royal-gold/20 rounded-br-3xl" />
      
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-royal-black/50 via-transparent to-royal-black/30 pointer-events-none" />
    </div>
  );
};

export default SplashScreen;
