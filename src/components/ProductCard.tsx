/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, ArrowUpRight, Plus, Eye } from 'lucide-react';
import { Product, ColorSwatch } from '../types';

interface ProductCardProps {
  product: Product;
  currency: 'NGN' | 'USD' | 'EUR' | 'GBP';
  onViewDetails: (product: Product) => void;
  onAddToBag: (product: Product, selectedColor: ColorSwatch, selectedSize: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  onViewDetails,
  onAddToBag,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorSwatch>(product.swatches[0]);
  const [isHovered, setIsHovered] = useState(false);

  const getPriceAndSymbol = (priceNGN: number) => {
    switch (currency) {
      case 'USD':
        return `$${Math.round(priceNGN / 1500)}`;
      case 'EUR':
        return `€${Math.round((priceNGN / 1500) * 0.92)}`;
      case 'GBP':
        return `£${Math.round((priceNGN / 1500) * 0.8)}`;
      case 'NGN':
      default:
        return `₦${priceNGN.toLocaleString()}`;
    }
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-transparent overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Stage */}
      <div className="relative aspect-3/4 bg-zinc-100 overflow-hidden rounded-xs">
        
        {/* Floating Exclusive Tags */}
        {product.tag && (
          <span className="absolute top-4 left-4 z-10 bg-zinc-900/90 text-white text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 backdrop-blur-xs font-mono select-none">
            {product.tag}
          </span>
        )}

        {/* Favorite Heart action */}
        <button
          id={`fav-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist();
          }}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white text-zinc-900 hover:text-orange-600 rounded-full transition-all duration-300 shadow-xs backdrop-blur-xs focus:outline-none"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            size={15}
            className={`transition-all duration-300 ${
              isWishlisted ? 'fill-orange-600 text-orange-600 scale-110' : 'text-zinc-600'
            }`}
          />
        </button>

        {/* Image tags - supporting hover toggles */}
        <div
          onClick={() => onViewDetails(product)}
          className="h-full w-full cursor-pointer overflow-hidden relative"
        >
          <img
            src={product.primaryImage}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out scale-100 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          
          {/* Quick Peek Button overlay on hover */}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
            <button
              id={`peek-btn-${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(product);
              }}
              className="bg-white/95 text-zinc-900 hover:bg-orange-600 hover:text-white px-5 py-2.5 text-[10px] tracking-[0.2em] font-medium uppercase inline-flex items-center space-x-2 shadow-lg transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
            >
              <Eye size={12} />
              <span>QUICK REVEAL</span>
            </button>
          </div>
        </div>

        {/* Rapid Add To Card Shortcut */}
        <div className="absolute bottom-4 right-4 z-10">
          <button
            id={`quick-add-${product.id}`}
            onClick={() => onAddToBag(product, selectedColor, product.sizes[0] || 'OS')}
            className="md:opacity-0 md:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 bg-orange-600 text-white p-2.5 rounded-full hover:bg-zinc-900 shadow-md transition-all duration-300 focus:outline-none"
            title={`Add ${product.name} to checkout bag`}
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Meta Product Details section */}
      <div className="pt-4 pb-2 flex flex-col flex-1">
        
        {/* Swatch List block */}
        <div className="flex items-center space-x-1.5 mb-2.5">
          {product.swatches.map((swatch) => (
            <button
              id={`swatch-${product.id}-${swatch.name.replace(/\s+/g, '-').toLowerCase()}`}
              key={swatch.name}
              onClick={() => setSelectedColor(swatch)}
              className={`relative w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                selectedColor.name === swatch.name
                  ? 'border-zinc-900 scale-110 shadow-xs'
                  : 'border-zinc-200 hover:border-zinc-400'
              }`}
              title={swatch.name}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: swatch.hex }}
              />
            </button>
          ))}
        </div>

        {/* Title and Price structure */}
        <div className="flex justify-between items-start space-x-4">
          <div className="flex-1">
            <h3
              onClick={() => onViewDetails(product)}
              className="text-xs font-light text-zinc-900 tracking-wider uppercase group-hover:text-orange-600 cursor-pointer transition-colors duration-300"
            >
              {product.name}
            </h3>
            <p className="text-[10px] font-mono text-zinc-500 mt-1 uppercase tracking-widest">
              {product.category}
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-mono font-medium text-zinc-900">
              {getPriceAndSymbol(product.price)}
            </span>
          </div>
        </div>

        {/* Short story excerpt visible on hover/focus */}
        <p className="text-[11px] text-zinc-500 mt-2.5 font-light line-clamp-1 group-hover:text-zinc-700 transition-colors duration-300">
          {product.description}
        </p>

      </div>
    </div>
  );
};

export default ProductCard;
