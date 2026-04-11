'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Filter, ChevronDown, ShoppingBag, Star, Heart, ZoomIn, Loader2 } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useAuth } from '../../contexts/AuthContext';
import ImageViewer from '../../components/ImageViewer';
import { fetchCategory, type Product } from '@/lib/api';

interface Category {
  title: string;
  description: string;
  products: Product[];
}

interface CategoryContentProps {
  slug: string;
}

const CategoryContent = ({ slug }: CategoryContentProps) => {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { addItem, openCart } = useCart();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q')?.toLowerCase() || '';
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<number | null>(null);
  const [sortOrder, setSortOrder] = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string | number>>({});

  const FOOTWEAR_SIZES = [6, 7, 8, 9, 10];
  const SHIRT_SIZES = ['M', 'L', 'XL', 'XXL'];
  const PANT_SIZES = ['M', 'L', 'XL', 'XXL'];
  const SUIT_SIZES = ['M', 'L', 'XL', 'XXL'];

  const getSizeOptions = (category: string) => {
    if (category === 'fine-footwear') return { label: 'Size (UK)', options: FOOTWEAR_SIZES };
    if (category === 'shirts') return { label: 'Size', options: SHIRT_SIZES };
    if (category === 'pants') return { label: 'Waist Size', options: PANT_SIZES };
    if (category === 'royal-suits') return { label: 'Chest Size', options: SUIT_SIZES };
    return null;
  };

  // 🔐 Auth Guard — redirect to login if not signed in (client-side fallback)
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace(`/login?redirect=/category/${slug}`);
    }
  }, [authLoading, isAuthenticated, router, slug]);

  useEffect(() => {
    if (!isAuthenticated) return;
    async function loadCategory() {
      try {
        setLoading(true);
        const data = await fetchCategory(slug);
        setCategory(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load category');
      } finally {
        setLoading(false);
      }
    }
    loadCategory();
  }, [slug, isAuthenticated]);

  const handleAddToCart = (product: Product) => {
    if (!isAuthenticated) { router.push('/login'); return; }
    const sizeConfig = getSizeOptions(product.category);
    
    if (sizeConfig && !selectedSizes[product.id]) {
      alert(`Please select a ${sizeConfig.label.toLowerCase()} before adding to cart.`);
      return;
    }
    const priceNumber = parseInt(product.price.replace(/[^0-9]/g, ''));
    const sizeSuffix = sizeConfig && selectedSizes[product.id]
      ? ` (Size ${selectedSizes[product.id]})`
      : '';
    addItem({
      id: product.id,
      name: product.name + sizeSuffix,
      brand: product.brand,
      price: priceNumber,
      image: product.image,
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
    openCart();
  };

  const handleToggleWishlist = (product: Product) => {
    if (!isAuthenticated) { router.push('/login'); return; }
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: parseInt(product.price.replace(/[^0-9]/g, '')),
        image: product.image,
        category: product.category,
        slug: product.name.toLowerCase().replace(/\s+/g, '-'),
      });
    }
  };

  // Helper to match category synonyms
  const matchesCategoryKeyword = (categorySlug: string, query: string) => {
    const synonyms: Record<string, string[]> = {
      'royal-suits': ['suits', 'tailoring', 'blazers', 'tuxedo', 'jackets', 'formal'],
      'luxury-watches': ['accessories', 'watches', 'timepieces', 'belts', 'ties', 'cufflinks'],
      'fine-footwear': ['footwear', 'shoes', 'boots', 'loafers', 'slippers', 'leather shoes'],
      'premium-fragrances': ['fragrances', 'perfumes', 'scents', 'cologne', 'oud'],
      'shirts': ['shirt', 'formal shirt', 'casual shirt', 'oxford shirt', 'linen shirt'],
      'pants': ['pant', 'trousers', 'chinos', 'formal pants', 'casual pants'],
    };
    
    return synonyms[categorySlug]?.some(syn => syn.includes(query)) || categorySlug.includes(query);
  };

  const filteredProducts = category ? category.products.filter(p => 
    p.name.toLowerCase().includes(searchQuery) || 
    p.brand.toLowerCase().includes(searchQuery) ||
    p.description.toLowerCase().includes(searchQuery) ||
    matchesCategoryKeyword(p.category, searchQuery)
  ) : [];

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aPrice = parseInt(a.price.replace(/[^0-9]/g, ''));
    const bPrice = parseInt(b.price.replace(/[^0-9]/g, ''));
    if (sortOrder === 'price-asc') return aPrice - bPrice;
    if (sortOrder === 'price-desc') return bPrice - aPrice;
    if (sortOrder === 'rating') return b.rating - a.rating;
    return 0;
  });

  // Show loader while auth is resolving
  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-royal-gold" />
      </div>
    );
  }

  // Don't render content for unauthenticated users (middleware handles redirect)
  if (!isAuthenticated) return null;

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-white/50">Category not found</p>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="pt-32 pb-12 bg-royal-dark border-b border-royal-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">{category?.title || 'Loading...'}</h1>
          <p className="text-white/60 text-lg">{category?.description || 'Loading...'}</p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="py-6 border-b border-white/10 sticky top-0 bg-royal-black/95 backdrop-blur-sm z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="flex items-center gap-2 px-4 py-2 border border-white/20 rounded text-white/70 hover:text-white hover:border-royal-gold transition-colors"
              >
                <Filter className="w-4 h-4" />
                Sort by
                <ChevronDown className="w-4 h-4" />
              </button>
              {showSortMenu && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-royal-dark border border-white/10 rounded shadow-xl z-20">
                  {[
                    { label: 'Default', value: 'default' },
                    { label: 'Price: Low to High', value: 'price-asc' },
                    { label: 'Price: High to Low', value: 'price-desc' },
                    { label: 'Top Rated', value: 'rating' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => { setSortOrder(opt.value as typeof sortOrder); setShowSortMenu(false); }}
                      className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-royal-gold/10 hover:text-royal-gold ${sortOrder === opt.value ? 'text-royal-gold' : 'text-white/70'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="text-white/50 ml-auto">{sortedProducts.length} products</span>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {sortedProducts.map((product) => (
              <div key={product.id} className="card-royal rounded-lg overflow-hidden group flex flex-col">
                <div className="relative aspect-square overflow-hidden cursor-pointer" onClick={() => { setCurrentImageIndex(sortedProducts.findIndex(p => p.id === product.id)); setViewerOpen(true); }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Zoom Icon Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="p-3 bg-royal-gold/90 rounded-full text-royal-black">
                      <ZoomIn className="w-6 h-6" />
                    </div>
                  </div>
                  {product.badge && (
                    <div className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded ${
                      product.badge === 'Sale' ? 'bg-red-500/90 text-white' :
                      product.badge === 'New' ? 'bg-green-500/90 text-white' :
                      'bg-royal-gold text-royal-black'
                    }`}>
                      {product.badge}
                    </div>
                  )}
                  {/* Wishlist */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleToggleWishlist(product)}
                      className={`p-2 bg-royal-black/80 backdrop-blur-sm rounded-full transition-colors ${
                        isInWishlist(product.id) ? 'text-red-500' : 'text-white hover:text-royal-gold'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-1 mb-1">
                    <Star className="w-3 h-3 fill-royal-gold text-royal-gold" />
                    <span className="text-xs text-royal-gold">{product.rating}</span>
                  </div>
                  <p className="text-xs text-white/50 uppercase tracking-wider mb-1">{product.brand}</p>
                  <h3 className="text-white font-medium mb-1 group-hover:text-royal-gold transition-colors">{product.name}</h3>
                  <p className="text-white/40 text-xs mb-3">{product.description}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-royal-gold font-semibold">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-white/40 line-through text-sm">{product.originalPrice}</span>
                    )}
                  </div>

                  {/* Size Selector */}
                  {(() => {
                    const sizeConfig = getSizeOptions(product.category);
                    if (!sizeConfig) return null;
                    return (
                      <div className="mb-4">
                        <p className="text-white/60 text-xs mb-2 uppercase tracking-wider">Select {sizeConfig.label}</p>
                        <div className="flex gap-2 flex-wrap">
                          {sizeConfig.options.map((size) => (
                            <button
                              key={size}
                              onClick={() => setSelectedSizes(prev => ({ ...prev, [product.id]: size }))}
                              className={`w-9 h-9 rounded text-sm font-semibold border transition-all duration-200 ${
                                selectedSizes[product.id] === size
                                  ? 'bg-royal-gold text-royal-black border-royal-gold'
                                  : 'bg-transparent text-white/70 border-white/20 hover:border-royal-gold hover:text-royal-gold'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Add to Cart Button - always visible */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`w-full mt-auto flex items-center justify-center gap-2 py-3 px-4 rounded font-medium text-sm transition-all duration-200 ${
                      addedId === product.id
                        ? 'bg-green-500 text-white'
                        : 'btn-royal'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {addedId === product.id ? '✓ Added to Cart!' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Image Viewer Modal */}
      <ImageViewer
        isOpen={viewerOpen}
        onClose={() => setViewerOpen(false)}
        products={sortedProducts}
        currentIndex={currentImageIndex}
        onNavigate={setCurrentImageIndex}
      />
    </>
  );
};

export default CategoryContent;
