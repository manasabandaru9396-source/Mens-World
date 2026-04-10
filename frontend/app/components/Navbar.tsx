'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Crown, Menu, X, ShoppingBag, Search, User, Shield, Heart, ArrowRight, LogOut } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth } from '../contexts/AuthContext';
import WishlistDrawer from './WishlistDrawer';

const Navbar = () => {
  const router = useRouter();
  const { isAuthenticated, logout, user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { toggleCart, totalItems } = useCart();
  const { itemCount: wishlistCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Collections', href: '/category/collections' },
    { name: 'Suits & Tailoring', href: '/category/royal-suits' },
    { name: 'Accessories', href: '/category/luxury-watches' },
    { name: 'Footwear', href: '/category/fine-footwear' },
    { name: 'Fragrances', href: '/category/premium-fragrances' },
    { name: 'Shirts', href: '/category/shirts' },
    { name: 'Pants', href: '/category/pants' },
  ];

  const handleProtectedNavigation = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (isAuthenticated) {
      router.push(href);
    } else {
      router.push(`/login?redirect=${encodeURIComponent(href)}`);
    }
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  };

  const handleProtectedAction = (e: React.MouseEvent, action: () => void) => {
    e.preventDefault();
    if (isAuthenticated) {
      action();
    } else {
      router.push('/login');
    }
  };

  const handleSearchSubmit = () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    if (searchQuery.trim()) {
      router.push(`/category/collections?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-royal-black/95 backdrop-blur-md border-b border-royal-gold/20'
          : 'bg-transparent'
      }`}
    >
      {/* Top Bar - Full Width */}
      <div className="w-full border-b border-white/5">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-14 gap-4">

            {/* Logo - fixed left, never shrinks */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <Crown className="w-6 h-6 text-royal-gold" />
              <span className="text-lg font-serif font-semibold tracking-wide whitespace-nowrap">
                <span className="gold-gradient">MEN&apos;S</span>
                <span className="text-white ml-1">WORLD</span>
              </span>
            </Link>

            {/* Center Navigation */}
            <div className="hidden lg:flex flex-1 items-center justify-evenly">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={(e) => handleProtectedNavigation(e, item.href)}
                  className="nav-item text-xs font-semibold tracking-widest uppercase text-white/75 hover:text-royal-gold transition-colors whitespace-nowrap px-1"
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-1 shrink-0 ml-auto lg:ml-0">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-white/70 hover:text-royal-gold transition-colors"
                title="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* User icon — goes to account if logged in, login if not */}
              {isAuthenticated ? (
                <Link href="/account" className="p-2 text-royal-gold hover:text-royal-goldlight transition-colors" title={`Account: ${user?.name}`}>
                  <User className="w-5 h-5" />
                </Link>
              ) : (
                <Link href="/login" className="p-2 text-white/70 hover:text-royal-gold transition-colors" title="Sign In">
                  <User className="w-5 h-5" />
                </Link>
              )}

              {/* Wishlist Button */}
              <button
                onClick={(e) => handleProtectedAction(e, () => setIsWishlistOpen(true))}
                className="p-2 text-white/70 hover:text-royal-gold transition-colors relative"
                title="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {isAuthenticated && wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-400 text-royal-black text-xs rounded-full flex items-center justify-center font-semibold">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Button */}
              <button
                onClick={(e) => handleProtectedAction(e, toggleCart)}
                className="p-2 text-white/70 hover:text-royal-gold transition-colors relative"
                title="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {isAuthenticated && totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-royal-gold text-royal-black text-xs rounded-full flex items-center justify-center font-semibold">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Logout button — only visible when logged in */}
              {isAuthenticated && (
                <button
                  onClick={logout}
                  className="p-2 text-white/50 hover:text-red-400 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 text-white"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>

              <Link href="/admin" className="p-2 text-white/70 hover:text-royal-gold transition-colors" title="Admin Login">
                <Shield className="w-5 h-5" />
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-royal-black border-t border-royal-gold/20">
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={(e) => handleProtectedNavigation(e, item.href)}
                className="block w-full text-left text-lg text-white hover:text-royal-gold transition-colors py-2 border-b border-white/5"
              >
                {item.name}
              </button>
            ))}
            {/* Mobile auth actions */}
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors py-2 text-sm"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 text-royal-gold hover:text-royal-goldlight transition-colors py-2 text-sm"
              >
                <User className="w-4 h-4" />
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>

    {/* Search Modal */}
    {isSearchOpen && (
      <div className="fixed inset-0 z-[100] bg-royal-black/95 backdrop-blur-md flex items-start justify-center pt-32">
        <div className="w-full max-w-2xl mx-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
                placeholder="Search for luxury suits, watches, accessories..."
                className="w-full pl-12 pr-4 py-4 bg-royal-dark border border-royal-gold/30 rounded-xl text-white text-lg focus:border-royal-gold outline-none"
                autoFocus
              />
            </div>
            <button
              onClick={() => setIsSearchOpen(false)}
              className="p-3 text-white/70 hover:text-white bg-royal-dark rounded-xl border border-white/10"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            <p className="text-white/50 text-sm uppercase tracking-wider">Popular Searches</p>
            <div className="flex flex-wrap gap-2">
              {['Royal Suits', 'Luxury Watches', 'Leather Shoes', 'Designer Ties', 'Premium Fragrances'].map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className="px-4 py-2 bg-royal-dark border border-white/10 rounded-full text-white/70 hover:border-royal-gold/50 hover:text-royal-gold transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {searchQuery && (
            <div className="mt-8 p-6 bg-royal-dark rounded-xl border border-royal-gold/20">
              <div className="flex items-center justify-between">
                <p className="text-white">Search results for &quot;{searchQuery}&quot;</p>
                <button
                  onClick={handleSearchSubmit}
                  className="flex items-center gap-2 text-royal-gold hover:text-royal-goldlight"
                >
                  View all results <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )}

    <WishlistDrawer
      isOpen={isWishlistOpen}
      onClose={() => setIsWishlistOpen(false)}
    />
    </>
  );
};

export default Navbar;
