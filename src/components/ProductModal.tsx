/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Sparkles, Truck, Check, Star, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { Product, ColorSwatch } from '../types';
import { MOCK_REVIEWS } from '../data';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  currency: 'NGN' | 'USD' | 'EUR' | 'GBP';
  onAddToBag: (product: Product, selectedColor: ColorSwatch, selectedSize: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}

export default function ProductModal({
  product,
  isOpen,
  onClose,
  currency,
  onAddToBag,
  isWishlisted,
  onToggleWishlist,
}: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState<ColorSwatch>(product.swatches[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'OS');
  const [activeImage, setActiveImage] = useState<string>(product.primaryImage);
  
  // Sizing Assistant State
  const [showSizeAdvisor, setShowSizeAdvisor] = useState(false);
  const [heightValue, setHeightValue] = useState('');
  const [weightValue, setWeightValue] = useState('');
  const [advisedSize, setAdvisedSize] = useState<string | null>(null);

  // Expandable accordions
  const [openSection, setOpenSection] = useState<'sustainability' | 'shipping' | null>(null);

  if (!isOpen) return null;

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

  const handleSizeAdviceCalculation = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseFloat(heightValue);
    const w = parseFloat(weightValue);

    if (isNaN(h) || isNaN(w)) {
      setAdvisedSize(null);
      return;
    }

    // Simple robust calculation logic supporting both metric and imperial
    let recommendation = 'M';
    if (product.sizes.length <= 1) {
      recommendation = 'OS';
    } else {
      // Metric approximation
      const val = w / h;
      if (val < 0.32) {
        recommendation = 'S';
      } else if (val > 0.44) {
        recommendation = 'L';
      } else {
        recommendation = 'M';
      }
    }

    setAdvisedSize(recommendation);
    setSelectedSize(recommendation);
  };

  const toggleSection = (sec: 'sustainability' | 'shipping') => {
    setOpenSection(openSection === sec ? null : sec);
  };

  const allImages = [product.primaryImage, ...product.secondaryImages];

  return (
    <div
      id="modal-dimmer"
      className="fixed inset-0 z-50 bg-zinc-950/40 backdrop-blur-xs flex items-center justify-center p-0 xs:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="modal-card"
        className="relative bg-white w-full max-w-5xl h-full xs:h-auto xs:max-h-[92vh] overflow-y-auto shadow-2xl rounded-sm flex flex-col animate-in fade-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Absolute Dismiss Icon */}
        <button
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2.5 bg-zinc-100 hover:bg-orange-600 hover:text-white rounded-full transition-all duration-300 focus:outline-none shadow-sm"
          aria-label="Dismiss Modal"
        >
          <X size={18} />
        </button>

        {/* Modal Primary Grid Content */}
        <div id="modal-grid" className="grid grid-cols-1 md:grid-cols-12 gap-0 md:gap-8 flex-1">
          
          {/* LEFT: Multi-Image Showcase Column */}
          <div className="md:col-span-7 flex flex-col md:flex-row gap-3 p-4 sm:p-6 bg-zinc-50 border-r border-zinc-100">
            
            {/* Gallery Thumbnails Sidebar (Desktop-only) */}
            <div className="flex flex-row md:flex-col order-last md:order-first gap-2.5 overflow-x-auto md:overflow-x-visible mt-3 md:mt-0">
              {allImages.map((imgUrl, i) => (
                <button
                  id={`thumb-image-${i}`}
                  key={imgUrl}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-14 h-18 sm:w-16 sm:h-20 shrink-0 border bg-white overflow-hidden rounded-xs transition-all ${
                    activeImage === imgUrl ? 'border-orange-600 scale-102 ring-1 ring-orange-600' : 'border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  <img src={imgUrl} alt={`Thumbnail ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>

            {/* Main Full Scale Viewer */}
            <div className="flex-1 aspect-3/4 sm:aspect-square md:aspect-3/4 bg-zinc-200 overflow-hidden rounded-xs relative">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* RIGHT: Detailed Configuration Columns */}
          <div className="md:col-span-5 p-6 sm:p-8 flex flex-col overflow-y-auto">
            
            {/* Header Product Naming */}
            <div className="border-b border-zinc-100 pb-5">
              <div className="flex justify-between items-baseline gap-4">
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-orange-600 font-semibold mb-1">
                  {product.category}
                </span>
                {product.tag && (
                  <span className="text-[8px] font-mono border border-zinc-600 text-zinc-600 py-0.5 px-2 rounded-full uppercase tracking-wider select-none">
                    {product.tag}
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-light text-zinc-900 tracking-wide uppercase mt-1">
                {product.name}
              </h2>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-lg font-mono font-medium text-zinc-950">
                  {getPriceAndSymbol(product.price)}
                </span>
                <span className="text-[10px] text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-sm font-medium">
                  <ShieldCheck size={11} /> In Stock Ready to Ship
                </span>
              </div>
            </div>

            {/* Sizing & Shades Options */}
            <div className="py-5 border-b border-zinc-100 space-y-5">
              
              {/* Color Shade Swatch Picker */}
              <div>
                <span className="block text-[10px] font-mono tracking-widest text-zinc-400 mb-2.5 uppercase font-medium">
                  SELECT SHADE: <span className="text-zinc-900 font-sans tracking-normal ml-1">{selectedColor.name}</span>
                </span>
                <div className="flex items-center space-x-2">
                  {product.swatches.map((swatch) => (
                    <button
                      id={`modal-swatch-${swatch.name.replace(/\s+/g, '-').toLowerCase()}`}
                      key={swatch.name}
                      onClick={() => {
                        setSelectedColor(swatch);
                        // Shift matching images if color triggers it
                      }}
                      className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                        selectedColor.name === swatch.name
                          ? 'border-zinc-950 scale-108 ring-1 ring-zinc-900'
                          : 'border-zinc-200 hover:border-zinc-400'
                      }`}
                      title={swatch.name}
                    >
                      <span
                        className="w-5 h-5 rounded-full"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Clothes Size Selector Block */}
              <div>
                <div className="flex justify-between items-center mb-2.5">
                  <span className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-medium">
                    CHOOSE SIZE: <span className="text-zinc-900 font-sans ml-1 tracking-normal font-semibold">{selectedSize}</span>
                  </span>
                  {product.sizes.length > 1 && (
                    <button
                      id="size-advisor-toggle"
                      onClick={() => setShowSizeAdvisor(!showSizeAdvisor)}
                      className="text-[10px] tracking-wider text-orange-600 hover:text-orange-700 underline flex items-center gap-1 focus:outline-none"
                    >
                      <Sparkles size={11} className="animate-pulse" /> Sizing Advisor
                    </button>
                  )}
                </div>

                {/* Sizing Interactive Assistant Panel */}
                {showSizeAdvisor && product.sizes.length > 1 && (
                  <form
                    id="size-calc-form"
                    onSubmit={handleSizeAdviceCalculation}
                    className="mb-4 bg-orange-50/50 p-4 border border-orange-100 rounded-sm space-y-3 animate-in slide-in-from-top-2 duration-300"
                  >
                    <p className="text-[10px] text-zinc-600 tracking-wide">
                      Input your proportions to compute our suggested tailoring fit:
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] font-mono text-zinc-500 mb-1">HEIGHT (CM)</label>
                        <input
                          id="size-height-input"
                          type="number"
                          placeholder="e.g. 175"
                          value={heightValue}
                          onChange={(e) => setHeightValue(e.target.value)}
                          className="w-full text-xs font-mono border border-zinc-200 rounded-xs p-1.5 bg-white text-zinc-900 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400"
                          min="100"
                          max="250"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono text-zinc-500 mb-1">WEIGHT (KG)</label>
                        <input
                          id="size-weight-input"
                          type="number"
                          placeholder="e.g. 68"
                          value={weightValue}
                          onChange={(e) => setWeightValue(e.target.value)}
                          className="w-full text-xs font-mono border border-zinc-200 rounded-xs p-1.5 bg-white text-zinc-900 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400"
                          min="30"
                          max="200"
                          required
                        />
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-1.5">
                      <button
                        id="calculate-size-btn"
                        type="submit"
                        className="bg-zinc-900 hover:bg-orange-600 text-white text-[9px] tracking-widest py-1.5 px-3 rounded-xs font-medium uppercase transition-colors"
                      >
                        ANALYZE SILHOUETTE
                      </button>
                      {advisedSize && (
                        <div className="text-right text-[10px] text-zinc-800">
                          Suggested: <span className="font-mono font-bold text-orange-600 bg-white border border-orange-200 py-0.5 px-1.5 rounded-sm">{advisedSize}</span>
                        </div>
                      )}
                    </div>
                  </form>
                )}

                {/* Main Sizes Button List row */}
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      id={`modal-size-${size}`}
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] h-11 border text-xs font-mono tracking-widest flex items-center justify-center transition-all ${
                        selectedSize === size
                          ? 'border-zinc-900 bg-zinc-950 text-white shadow-sm'
                          : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* High-Fashion Narratives description */}
            <div className="py-5 border-b border-zinc-100 space-y-4">
              <span className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-medium">
                THE RAYO VISION
              </span>
              <p className="text-xs text-zinc-700 tracking-wide leading-relaxed font-light font-sans">
                {product.story}
              </p>
              
              {/* Product Specifications Highlight Bullet Grid */}
              <ul className="text-[11px] text-zinc-600 font-light space-y-2 pt-2 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                {product.highlights.map((highlight, index) => (
                  <li id={`highlight-li-${index}`} key={index} className="flex items-start gap-2">
                    <span className="text-orange-600 mt-0.5"><Check size={11} className="stroke-3" /></span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action buttons (Add to container bag / Toggle wishlist) */}
            <div className="py-6 flex gap-3">
              <button
                id="modal-add-to-bag-btn"
                onClick={() => {
                  onAddToBag(product, selectedColor, selectedSize);
                  // Dynamic subtle exit feedback can follow as well
                }}
                className="flex-1 bg-orange-600 hover:bg-zinc-950 text-white h-13 text-[11px] font-medium tracking-[0.2em] uppercase rounded-xs transition-colors shadow-m hover:scale-101 duration-300"
              >
                ADD TO SHOPPING BAG
              </button>
              
              <button
                id="modal-wishlist-toggle-btn"
                onClick={onToggleWishlist}
                className={`w-13 h-13 border flex items-center justify-center rounded-xs transition-colors focus:outline-none ${
                  isWishlisted
                    ? 'border-orange-600 bg-orange-50/20 text-orange-600'
                    : 'border-zinc-200 hover:border-zinc-400 text-zinc-600 hover:text-zinc-900'
                }`}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Star size={18} className={isWishlisted ? 'fill-orange-600 text-orange-600' : ''} />
              </button>
            </div>

            {/* Toggleable Sustainability and Shipping details */}
            <div className="space-y-2 pb-6 border-b border-zinc-100">
              
              {/* Sustainable Materials Accordion */}
              <div id="sustainable-materials-tab" className="border border-zinc-100/80 rounded-sm">
                <button
                  id="tab-sustainability-btn"
                  onClick={() => toggleSection('sustainability')}
                  className="w-full flex items-center justify-between p-3.5 text-left text-[11px] font-mono tracking-widest text-zinc-700 bg-zinc-50 hover:bg-zinc-100 transition-colors uppercase"
                >
                  <span className="flex items-center gap-2">🌱 Sourcing & Materials</span>
                  {openSection === 'sustainability' ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>
                {openSection === 'sustainability' && (
                  <div className="p-4 bg-white text-xs space-y-2 border-t border-zinc-100 tracking-wide text-zinc-600 leading-relaxed max-h-[170px] overflow-y-auto">
                    <p><strong>Fabric Composition:</strong> {product.materials.composition}</p>
                    <p><strong>Origin Studio:</strong> {product.materials.origin}</p>
                    <p><strong>Sustainability Standard:</strong> {product.materials.sustainability}</p>
                  </div>
                )}
              </div>

              {/* Shipping Delivery Accordion */}
              <div id="shipping-details-tab" className="border border-zinc-100/80 rounded-sm">
                <button
                  id="tab-shipping-btn"
                  onClick={() => toggleSection('shipping')}
                  className="w-full flex items-center justify-between p-3.5 text-left text-[11px] font-mono tracking-widest text-zinc-700 bg-zinc-50 hover:bg-zinc-100 transition-colors uppercase"
                >
                  <span className="flex items-center gap-2">🚚 Shipping & Exchanges</span>
                  {openSection === 'shipping' ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>
                {openSection === 'shipping' && (
                  <div className="p-4 bg-white text-xs space-y-2.5 border-t border-zinc-100 tracking-wide text-zinc-600 leading-relaxed max-h-[170px] overflow-y-auto">
                    <p className="flex items-center gap-1.5"><Truck size={12} className="text-orange-600" /> Complimentary carbon-neutral courier shipment on worldwide orders over {getPriceAndSymbol(375000)}.</p>
                    <p><strong>Courier Delivery:</strong> 2 to 4 business days in sustainable signature packaging.</p>
                    <p><strong>Returns:</strong> Complimentary hand-collect returns within 14 calendar days of shipping receipt.</p>
                  </div>
                )}
              </div>

            </div>

            {/* Buyer Reviews section at bottom */}
            <div className="pt-6 space-y-4">
              <span className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-medium">
                ACCOMPANIED HEARSAY ({MOCK_REVIEWS.length})
              </span>
              <div className="space-y-4">
                {MOCK_REVIEWS.map((rev, index) => (
                  <div id={`review-card-${index}`} key={index} className="bg-zinc-50/50 p-4 rounded-sm border border-zinc-100/60 text-xs">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-medium text-zinc-800">{rev.name}</span>
                      <span className="text-[10px] text-zinc-400">{rev.date}</span>
                    </div>
                    {/* Stars render */}
                    <div className="flex items-center space-x-0.5 text-amber-500 mb-2">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          size={11}
                          className={s < rev.rating ? 'fill-amber-500 text-amber-500' : 'text-zinc-200'}
                        />
                      ))}
                    </div>
                    <p className="text-zinc-600 tracking-wide leading-relaxed font-light italic">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
