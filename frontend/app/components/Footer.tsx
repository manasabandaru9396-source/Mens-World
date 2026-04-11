'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Crown, Mail, MapPin, Phone, CheckCircle } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subError, setSubError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubError('');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubError('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-royal-dark border-t border-royal-gold/20">
      {/* ... Newsletter ... */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-white mb-2">Join the Royal Circle</h3>
              <p className="text-white/60">Subscribe for exclusive access to new collections and private events.</p>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-3 px-6 py-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                <div>
                  <p className="text-green-400 font-medium">Successfully subscribed!</p>
                  <p className="text-white/50 text-sm">Welcome to the Royal Circle.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="px-6 py-3 bg-royal-black border border-royal-gold/30 rounded text-white placeholder-white/40 focus:outline-none focus:border-royal-gold transition-colors w-full sm:w-80"
                  />
                  <button type="submit" className="btn-royal whitespace-nowrap">Subscribe</button>
                </div>
                {subError && (
                  <p className="text-red-400 text-sm">{subError}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Crown className="w-8 h-8 text-royal-gold" />
              <span className="text-xl font-serif font-semibold tracking-wide">
                <span className="gold-gradient">MEN&apos;S</span>
                <span className="text-white ml-2">WORLD</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              The epitome of men&apos;s luxury fashion since 1999. Curating the finest collection 
              for the modern gentleman.
            </p>

          </div>

          {/* Shop Column */}
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-3">
              <li><Link href="/category/royal-suits" className="text-white/60 hover:text-royal-gold transition-colors text-sm">Royal Suits</Link></li>
              <li><Link href="/category/luxury-watches" className="text-white/60 hover:text-royal-gold transition-colors text-sm">Luxury Watches</Link></li>
              <li><Link href="/category/fine-footwear" className="text-white/60 hover:text-royal-gold transition-colors text-sm">Fine Footwear</Link></li>
              <li><Link href="/category/premium-fragrances" className="text-white/60 hover:text-royal-gold transition-colors text-sm">Premium Fragrances</Link></li>
              <li><Link href="/category/collections" className="text-white/60 hover:text-royal-gold transition-colors text-sm">Accessories</Link></li>
              <li><Link href="/category/collections" className="text-white/60 hover:text-royal-gold transition-colors text-sm">New Arrivals</Link></li>
            </ul>
          </div>



          {/* Contact Column */}
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-royal-gold mt-1" />
                <span className="text-white/60 text-sm">
                  Rajahmundry<br />
                  Door no: 93/96
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-royal-gold" />
                <span className="text-white/60 text-sm">9573293588</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-royal-gold" />
                <span className="text-white/60 text-sm">manasabandaru9396@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              &copy; 2026 Men&apos;s World. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-royal-gold transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-white/40 hover:text-royal-gold transition-colors text-sm">Terms of Service</a>
              <a href="#" className="text-white/40 hover:text-royal-gold transition-colors text-sm">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
