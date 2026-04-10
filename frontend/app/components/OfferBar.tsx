'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Gift, Crown, Truck, Tag } from 'lucide-react';

const OfferBar = () => {
  const [currentOfferIndex, setCurrentOfferIndex] = useState(0);

  const offers = [
    {
      icon: <Sparkles className="w-3 h-3" />,
      text: "Limited Time: Royal Spring Collection - 20% OFF",
      action: "Shop Now",
      link: "/category/collections"
    },
    {
      icon: <Gift className="w-3 h-3" />,
      text: "Free Luxury Gift Box on orders above ₹2,000",
      action: "Learn More",
      link: "#"
    },
    {
      icon: <Truck className="w-3 h-3" />,
      text: "Complimentary Express Shipping on orders over ₹5,000",
      action: "Shop Now", 
      link: "/category/collections"
    },
    {
      icon: <Crown className="w-3 h-3" />,
      text: "VIP Members: Exclusive Early Access to New Arrivals",
      action: "Join VIP",
      link: "#"
    },
    {
      icon: <Tag className="w-3 h-3" />,
      text: "Weekend Special: Extra 10% off on Premium Watches",
      action: "View Deals",
      link: "/category/luxury-watches"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentOfferIndex((prev) => (prev + 1) % offers.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [offers.length]);

  const currentOffer = offers[currentOfferIndex];

  return (
    <div className="bg-gradient-to-r from-royal-gold via-royal-goldlight to-royal-gold py-2 overflow-hidden relative z-[60]">
      <div className="flex items-center justify-center gap-4 text-royal-black text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500">
        {currentOffer.icon}
        <span className="animate-in fade-in-50 duration-300">
          {currentOffer.text}
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-royal-black" />
        <a 
          href={currentOffer.link} 
          className="flex items-center gap-1 hover:underline transition-colors"
        >
          {currentOffer.action} <ArrowRight className="w-3 h-3" />
        </a>
      </div>

      {/* Offer indicators */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex gap-1">
        {offers.map((_, index) => (
          <div
            key={index}
            className={`w-1 h-1 rounded-full transition-all duration-300 ${
              index === currentOfferIndex 
                ? 'bg-royal-black w-2' 
                : 'bg-royal-black/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default OfferBar;
