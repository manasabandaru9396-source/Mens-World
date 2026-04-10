'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, RotateCcw, Image } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  brand: string;
  price: string;
  originalPrice?: string;
  rating: number;
  image: string;
  relatedImages: string[];
  badge?: string;
  description: string;
}

interface ImageViewerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

const ImageViewer = ({ isOpen, onClose, products, currentIndex, onNavigate }: ImageViewerProps) => {
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const currentProduct = products[currentIndex];
  const allImages = [currentProduct?.image, ...(currentProduct?.relatedImages || [])];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setZoom(1);
      setPosition({ x: 0, y: 0 });
      setCurrentImageIndex(0);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    setCurrentImageIndex(0);
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        if (e.shiftKey) {
          handlePrevProduct();
        } else {
          handlePrevImage();
        }
      }
      if (e.key === 'ArrowRight') {
        if (e.shiftKey) {
          handleNextProduct();
        } else {
          handleNextImage();
        }
      }
      if (e.key === '+' || e.key === '=') handleZoomIn();
      if (e.key === '-') handleZoomOut();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, currentImageIndex, zoom, allImages.length]);

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.25, 0.5));
    if (zoom <= 0.75) {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleReset = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const handlePrevProduct = () => {
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1);
    }
  };

  const handleNextProduct = () => {
    if (currentIndex < products.length - 1) {
      onNavigate(currentIndex + 1);
    }
  };

  const handlePrevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(prev => prev - 1);
      setZoom(1);
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleNextImage = () => {
    if (currentImageIndex < allImages.length - 1) {
      setCurrentImageIndex(prev => prev + 1);
      setZoom(1);
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      handleZoomIn();
    } else {
      handleZoomOut();
    }
  };

  if (!isOpen || !currentProduct) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-royal-black/80 border-b border-royal-gold/20">
        <div className="flex items-center gap-4">
          <h3 className="text-white font-serif text-lg">{currentProduct.name}</h3>
          <span className="text-royal-gold">{currentProduct.brand}</span>
          <span className="text-white/60">{currentProduct.price}</span>
          <div className="flex items-center gap-1 ml-4 px-2 py-1 bg-royal-gold/20 rounded-full">
            <Image className="w-3 h-3 text-royal-gold" />
            <span className="text-royal-gold text-xs">
              {currentImageIndex + 1} / {allImages.length}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/60 text-sm mr-2">
            Product {currentIndex + 1} / {products.length}
          </span>
          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Main Image Area */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center">
        {/* Navigation Arrows */}
        {currentIndex > 0 && (
          <button
            onClick={handlePrevProduct}
            className="absolute left-4 z-10 p-3 bg-royal-black/60 hover:bg-royal-black/80 text-white rounded-full transition-all hover:scale-110"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
        )}
        {currentIndex < products.length - 1 && (
          <button
            onClick={handleNextProduct}
            className="absolute right-4 z-10 p-3 bg-royal-black/60 hover:bg-royal-black/80 text-white rounded-full transition-all hover:scale-110"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        )}

        {/* Image Container */}
        <div
          className="relative cursor-move"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <img
            src={allImages[currentImageIndex]}
            alt={`${currentProduct.name} - View ${currentImageIndex + 1}`}
            className="max-w-[85vw] max-h-[75vh] object-contain transition-transform duration-200"
            style={{
              transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
              cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default'
            }}
            draggable={false}
          />
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-center gap-4 px-6 py-4 bg-royal-black/80 border-t border-royal-gold/20">
        <button
          onClick={handleZoomOut}
          disabled={zoom <= 0.5}
          className="p-3 bg-royal-dark hover:bg-royal-gold/20 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
        
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-royal-dark hover:bg-royal-gold/20 text-white rounded-lg transition-all flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="text-sm">{Math.round(zoom * 100)}%</span>
        </button>
        
        <button
          onClick={handleZoomIn}
          disabled={zoom >= 3}
          className="p-3 bg-royal-dark hover:bg-royal-gold/20 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
      </div>

      {/* Related Images Strip */}
      <div className="px-6 py-3 bg-royal-black/60 border-t border-royal-gold/10">
        <p className="text-white/50 text-xs text-center mb-2">Product Images</p>
        <div className="flex items-center justify-center gap-2 max-w-4xl mx-auto overflow-x-auto">
          {allImages.map((img, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentImageIndex(index);
                setZoom(1);
                setPosition({ x: 0, y: 0 });
              }}
              className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                index === currentImageIndex 
                  ? 'border-royal-gold ring-2 ring-royal-gold/30' 
                  : 'border-transparent hover:border-royal-gold/50'
              }`}
            >
              <img
                src={img}
                alt={`View ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Product Thumbnails */}
      <div className="px-6 py-3 bg-royal-black/40 border-t border-royal-gold/10">
        <p className="text-white/50 text-xs text-center mb-2">Other Products</p>
        <div className="flex items-center justify-center gap-2 max-w-4xl mx-auto overflow-x-auto">
          {products.map((product, index) => (
            <button
              key={product.id}
              onClick={() => {
                onNavigate(index);
              }}
              className={`flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                index === currentIndex 
                  ? 'border-white ring-2 ring-royal-gold/50' 
                  : 'border-transparent hover:border-white/30'
              }`}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="px-6 py-2 bg-royal-black/40 text-center">
        <p className="text-white/40 text-xs">
          Mouse wheel or +/- to zoom • Click & drag to pan when zoomed • ← → for images • Shift + ← → for products • ESC to close
        </p>
      </div>
    </div>
  );
};

export default ImageViewer;
