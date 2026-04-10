'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Sparkles, Crown, Play } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Hero = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const backgroundImages = [
    'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  const handleExplore = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAuthenticated) {
      router.push('/category/collections');
    } else {
      router.push('/login');
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Slideshow */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ${
              index === currentImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
            }`}
            style={{
              backgroundImage: `url('${image}')`,
            }}
          />
        ))}
        <div className="hero-overlay absolute inset-0" />
        
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-royal-black/60 via-transparent to-royal-black/60 animate-pulse" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-px h-40 bg-gradient-to-b from-transparent via-royal-gold/50 to-transparent hidden lg:block animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-px h-40 bg-gradient-to-b from-transparent via-royal-gold/50 to-transparent hidden lg:block animate-pulse delay-75" />
      
      {/* Floating crown icons */}
      <div className="absolute top-20 right-20 text-royal-gold/20 animate-bounce">
        <Crown className="w-8 h-8" />
      </div>
      <div className="absolute bottom-20 left-20 text-royal-gold/20 animate-bounce delay-150">
        <Crown className="w-6 h-6" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge with animation */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-royal-gold/30 bg-royal-black/50 backdrop-blur-sm mb-8 animate-in slide-in-from-top-4 duration-1000">
          <Sparkles className="w-4 h-4 text-royal-gold" />
          <span className="text-sm text-royal-gold/90 tracking-wide uppercase">New Royal Collection 2026</span>
        </div>

        {/* Main heading with staggered animation */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold mb-6">
          <span className="text-white block mb-2 animate-in slide-in-from-left-8 duration-1000 delay-200">Define Your</span>
          <span className="gold-gradient animate-in slide-in-from-right-8 duration-1000 delay-400">Legacy</span>
        </h1>

        {/* Ornamental divider */}
        <div className="ornament mx-auto mb-6 animate-in fade-in-50 duration-1000 delay-600" />

        {/* Description */}
        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed animate-in slide-in-from-bottom-4 duration-1000 delay-800">
          Discover the epitome of men&apos;s luxury fashion. Exquisite craftsmanship, 
          timeless elegance, and unparalleled sophistication await.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in-50 duration-1000 delay-1000">
          <button 
            onClick={handleExplore}
            className="btn-royal flex items-center gap-2 group shadow-lg shadow-royal-gold/30 hover:shadow-royal-gold/50 transition-all duration-300"
          >
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            Explore Collections
          </button>
          <a href="#featured" className="btn-outline-royal group">
            <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
            Exclusive Preview
          </a>
        </div>

        {/* Stats with counter animation */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto animate-in slide-in-from-bottom-8 duration-1000 delay-1200">
          <div className="text-center group">
            <div className="text-2xl md:text-3xl font-serif text-royal-gold group-hover:scale-110 transition-transform">50+</div>
            <div className="text-xs text-white/50 uppercase tracking-wider mt-1">Luxury Brands</div>
          </div>
          <div className="text-center border-x border-white/10 group">
            <div className="text-2xl md:text-3xl font-serif text-royal-gold group-hover:scale-110 transition-transform">10K+</div>
            <div className="text-xs text-white/50 uppercase tracking-wider mt-1">Premium Items</div>
          </div>
          <div className="text-center group">
            <div className="text-2xl md:text-3xl font-serif text-royal-gold group-hover:scale-110 transition-transform">25</div>
            <div className="text-xs text-white/50 uppercase tracking-wider mt-1">Years Legacy</div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-white/40 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-royal-gold/50 to-transparent" />
        <div className="w-1 h-1 bg-royal-gold rounded-full" />
      </div>

      {/* Image indicators */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentImageIndex 
                ? 'bg-royal-gold w-8' 
                : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
