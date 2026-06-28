import React, { useState, useEffect } from "react";
import {
  SlidersHorizontal,
  Search,
  Sparkles,
  Heart,
  Trash2,
  ShoppingBag,
  X,
} from "lucide-react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import StyleHarmonizer from "./components/StyleHarmonizer";
import BrandStory from "./components/BrandStory";
import CartDrawer from "./components/CartDrawer";
import { Product, CartItem, ColorSwatch } from "./types";
import { PRODUCTS, HERO_IMAGE } from "./data";

export default function App() {
  const [activeTab, setActiveTab] = useState<
    "shop" | "harmonizer" | "manifesto"
  >("shop");
  const [currency, setCurrency] = useState<"NGN" | "USD" | "EUR" | "GBP">(
    "NGN",
  );
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [heroSize, setHeroSize] = useState<string>("M");

  // Filter & Search values
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<
    "default" | "price-asc" | "price-desc"
  >("default");

  // Trigger overlays
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const cachedCart = localStorage.getItem("rayo_cart_v1");
    const cachedWish = localStorage.getItem("rayo_wishlist_v1");

    if (cachedCart) {
      try {
        setCartItems(JSON.parse(cachedCart));
      } catch (e) {
        console.error("Failed reading cart cache:", e);
      }
    }

    if (cachedWish) {
      try {
        setWishlist(JSON.parse(cachedWish));
      } catch (e) {
        console.error("Failed reading wishlist cache:", e);
      }
    }
  }, []);

  // Save changes to localStorage
  const saveCartToCache = (newCart: CartItem[]) => {
    setCartItems(newCart);
    localStorage.setItem("rayo_cart_v1", JSON.stringify(newCart));
  };

  const saveWishlistToCache = (newWishlist: Product[]) => {
    setWishlist(newWishlist);
    localStorage.setItem("rayo_wishlist_v1", JSON.stringify(newWishlist));
  };

  // Add Item to active Bag
  const handleAddToBag = (
    product: Product,
    color: ColorSwatch,
    size: string,
  ) => {
    // Unique ID combining spec tokens
    const itemKey = `${product.id}-${color.name.replace(/\s+/g, "-").toLowerCase()}-${size}`;
    const existing = cartItems.find((item) => item.id === itemKey);

    if (existing) {
      const updated = cartItems.map((item) =>
        item.id === itemKey ? { ...item, quantity: item.quantity + 1 } : item,
      );
      saveCartToCache(updated);
    } else {
      const newItem: CartItem = {
        id: itemKey,
        product,
        selectedColor: color,
        selectedSize: size,
        quantity: 1,
      };
      saveCartToCache([...cartItems, newItem]);
    }

    // Auto trigger bag opening as luxurious user feedback
    setCartOpen(true);
  };

  // Bulk add outfit items from the Harmonizer
  const handleAddMultipleToBag = (
    items: Array<{ product: Product; color: ColorSwatch; size: string }>,
  ) => {
    let currentCart = [...cartItems];

    items.forEach(({ product, color, size }) => {
      const itemKey = `${product.id}-${color.name.replace(/\s+/g, "-").toLowerCase()}-${size}`;
      const existingIdx = currentCart.findIndex((item) => item.id === itemKey);

      if (existingIdx > -1) {
        currentCart[existingIdx].quantity += 1;
      } else {
        currentCart.push({
          id: itemKey,
          product,
          selectedColor: color,
          selectedSize: size,
          quantity: 1,
        });
      }
    });

    saveCartToCache(currentCart);
    setCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    const updated = cartItems
      .map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item,
      )
      .filter((item) => item.quantity > 0);
    saveCartToCache(updated);
  };

  const handleRemoveItem = (id: string) => {
    const updated = cartItems.filter((item) => item.id !== id);
    saveCartToCache(updated);
  };

  const handleClearCart = () => {
    saveCartToCache([]);
  };

  // Toggle saving to Favorites (wishlist)
  const handleToggleWishlist = (product: Product) => {
    const isSaved = wishlist.some((item) => item.id === product.id);
    if (isSaved) {
      const updated = wishlist.filter((item) => item.id !== product.id);
      saveWishlistToCache(updated);
    } else {
      saveWishlistToCache([...wishlist, product]);
    }
  };

  // Calculate sum counts for Navbar badge displays
  const getCartTotalCount = () => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  };

  // Filter and sorting mechanics
  const getFilteredProducts = () => {
    let result = [...PRODUCTS];

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim() !== "") {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (sortOrder === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  };

  const filteredList = getFilteredProducts();

  const getPriceAndSymbol = (priceNGN: number) => {
    switch (currency) {
      case "USD":
        return `$${Math.round(priceNGN / 1500)}`;
      case "EUR":
        return `€${Math.round((priceNGN / 1500) * 0.92)}`;
      case "GBP":
        return `£${Math.round((priceNGN / 1500) * 0.8)}`;
      case "NGN":
      default:
        return `₦${priceNGN.toLocaleString()}`;
    }
  };

  return (
    <div
      id="rayo-label-app"
      className="min-h-screen bg-zinc-50 text-zinc-900 select-text flex flex-col justify-between selection:bg-orange-600 selection:text-white font-sans antialiased"
    >
      {/* Dynamic Promotion Ribbons */}
      <div
        id="promo-ticker"
        className="bg-[#FF6B35] text-white py-2 px-4 sm:px-12 flex justify-between items-center text-[10px] tracking-[0.2em] font-medium font-sans select-none"
      >
        <span>WORLDWIDE SHIPPING AVAILABLE</span>

        <span>COMPLIMENTARY RETURNS</span>
      </div>

      {/* Main Navigation Component */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        cartCount={getCartTotalCount()}
        wishlistCount={wishlist.length}
        onCartToggle={() => setCartOpen(true)}
        onWishlistToggle={() => setWishlistOpen(true)}
        currency={currency}
        setCurrency={setCurrency}
      />

      {/* Primary tab views orchestrator */}
      <main className="grow">
        {/* VIEW A: SHOP GRID CATEGORY VIEWER */}
        {activeTab === "shop" && (
          <div id="shop-tab-group" className="animate-in fade-in duration-500">
            {/* Primary Launch Hero Banner — Geometric Split Grid */}
            <div
              id="shop-hero-banner"
              className="border-b border-zinc-200 bg-zinc-50 grid grid-cols-1 lg:grid-cols-12 min-h-[85vh] lg:h-[85vh] overflow-hidden"
            >
              {/* Left Column: Geometric Canvas Frame */}
              <div className="col-span-12 lg:col-span-7 relative bg-zinc-100 flex items-center justify-center p-6 md:p-12 overflow-hidden group min-h-[400px] lg:h-full">
                <div className="absolute inset-0 bg-[#FF6B35] opacity-[0.06] pointer-events-none" />

                {/* Thick double white geometric border enclosing the image */}
                <div className="relative w-full max-w-sm sm:max-w-md aspect-5/6 lg:h-[85%] border-[16] sm:border-[24] border-white shadow-2xl flex items-center justify-center overflow-hidden transition-all duration-700 bg-zinc-200">
                  <img
                    src={HERO_IMAGE}
                    alt="Rayo fashion editorial silhouette"
                    className="absolute inset-0 w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-all duration-[8000]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#FF6B35] opacity-10 pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/25 to-transparent pointer-events-none" />
                  <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-[#FF6B35] mix-blend-multiply blur-xl opacity-30 animate-pulse pointer-events-none" />

                  <div className="absolute bottom-6 left-6 text-white text-[9px] tracking-[0.3em] font-medium uppercase drop-shadow-xs font-mono">
                    RAYO LABEL
                  </div>
                </div>

                {/* Left Floating Text */}
                <div className="absolute bottom-24 left-6 sm:bottom-32 sm:left-12 pointer-events-none select-none">
                  <p className="text-[10px] pr-1 tracking-[0.4em] font-bold text-zinc-400 mb-1 uppercase font-mono">
                    Summer / 26
                  </p>
                  <h2 className="text-3xl sm:text-5xl font-serif italic text-zinc-900 leading-tight">
                    Refining the <br />
                    African Woman
                  </h2>
                </div>
              </div>

              {/* Right Column: Signature piece interactive showcase */}
              <div className="col-span-12 lg:col-span-5 flex flex-col justify-center p-8 sm:p-14 lg:p-16 border-t lg:border-t-0 lg:border-l border-zinc-200 bg-white">
                {(() => {
                  const signatureProduct =
                    PRODUCTS.find((p) => p.id === "rayo-slip-dress") ||
                    PRODUCTS[0];
                  // Use Signature Orange (Vibrant Solar)
                  const heroColor =
                    signatureProduct.swatches.find((s) => s.isOrange) ||
                    signatureProduct.swatches[0];

                  return (
                    <div
                      id="hero-interactive-card"
                      className="space-y-6 sm:space-y-8"
                    >
                      <div>
                        <span className="text-[#FF6B35] text-xs font-bold tracking-widest uppercase font-mono">
                          Signature Piece
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-serif mt-2 mb-3 leading-tight tracking-tight text-zinc-900">
                          Solar Silk <br />
                          Asymmetric Dress
                        </h1>
                        <p className="text-zinc-500 text-sm leading-relaxed font-light">
                          A fluid silhouette crafted from sustainable orange
                          mulberry silk. Designed for movement and effortless
                          sophistication.
                        </p>
                        <div className="mt-4 flex items-baseline gap-2">
                          <span className="text-2xl font-light text-zinc-950 font-serif">
                            {getPriceAndSymbol(signatureProduct.price)}
                          </span>
                          <span className="text-xs text-zinc-400 font-mono">
                            Free Worldwide Delivery
                          </span>
                        </div>
                      </div>

                      {/* Interactive Configuration */}
                      <div className="space-y-4 pt-2">
                        <div>
                          <div className="flex justify-between items-center mb-2.5">
                            <span className="text-[10px] tracking-[0.2em] font-semibold text-zinc-500 uppercase">
                              SELECT SIZE
                            </span>
                            <span className="text-[10px] tracking-wider text-zinc-400 font-mono uppercase">
                              Standard Fit
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {["XS", "S", "M", "L", "XL"].map((sz) => {
                              const isAvailable = true;
                              return (
                                <button
                                  key={sz}
                                  onClick={() => setHeroSize(sz)}
                                  className={`w-10 h-10 rounded-full border text-xs font-semibold uppercase flex items-center justify-center transition-all ${
                                    heroSize === sz
                                      ? "bg-zinc-900 border-zinc-900 text-white shadow-xs scale-105"
                                      : "border-zinc-200 text-zinc-800 hover:border-[#FF6B35] hover:text-[#FF6B35]"
                                  }`}
                                >
                                  {sz}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Interactive Action buttons */}
                        <div className="pt-2 space-y-3">
                          <button
                            onClick={() =>
                              handleAddToBag(
                                signatureProduct,
                                heroColor,
                                heroSize,
                              )
                            }
                            className="w-full bg-[#FF6B35] text-white py-4 text-xs font-bold tracking-[0.25em] uppercase hover:bg-[#e85a2a] hover:scale-[1.01] shadow-lg shadow-orange-100/50 rounded-xs transition-all flex items-center justify-center gap-2"
                          >
                            <ShoppingBag size={14} /> ADD TO BAG
                          </button>

                          <button
                            onClick={() =>
                              handleToggleWishlist(signatureProduct)
                            }
                            className="w-full border border-zinc-200 text-zinc-800 py-4 text-xs font-bold tracking-[0.25em] uppercase hover:bg-zinc-50 rounded-xs transition-colors flex items-center justify-center gap-2"
                          >
                            <Heart
                              size={14}
                              className={
                                wishlist.some(
                                  (w) => w.id === signatureProduct.id,
                                )
                                  ? "fill-red-500 text-red-500"
                                  : ""
                              }
                            />
                            {wishlist.some((w) => w.id === signatureProduct.id)
                              ? "WISHLISTED"
                              : "ADD TO WISHLIST"}
                          </button>
                        </div>

                        {/* Highlights tags */}
                        <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-[10px] tracking-wide text-zinc-400 font-mono">
                          <span className="flex items-center gap-1">
                            ✦ 100% Organically Sourced
                          </span>
                          <span>✦ Ships Tomorrow</span>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Collection Catalog Grid Section */}
            <div
              id="collection-catalog"
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
            >
              {/* Grid Header and Controls bar */}
              <div className="border-b border-zinc-200/80 pb-6 mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                  <h3
                    id="collection-grid-title"
                    className="text-xl sm:text-2xl font-light tracking-wide text-zinc-900 uppercase"
                  >
                    The Solar Core Collection
                  </h3>
                  <p className="text-zinc-500 text-xs font-light tracking-wider mt-1">
                    Showing {filteredList.length} hand-crafted limited
                    silhouettes.
                  </p>
                </div>

                {/* Filters Row */}
                <div
                  id="search-filter-controls"
                  className="flex flex-wrap items-center gap-4 text-xs font-sans"
                >
                  {/* Category Pill Filters */}
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { id: "all", name: "ALL" },
                      { id: "apparel", name: "PREMIUM APPAREL" },
                      { id: "bags", name: "LEATHER BAGS" },
                      { id: "accessories", name: "ACCESSORIES" },
                    ].map((categ) => (
                      <button
                        id={`filter-pill-${categ.id}`}
                        key={categ.id}
                        onClick={() => setSelectedCategory(categ.id)}
                        className={`h-9 px-4.5 rounded-full border text-[10px] font-mono tracking-widest font-medium transition-all duration-200 uppercase ${
                          selectedCategory === categ.id
                            ? "bg-zinc-900 border-zinc-900 text-white shadow-xs"
                            : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900"
                        }`}
                      >
                        {categ.name}
                      </button>
                    ))}
                  </div>

                  {/* Sorter Selector */}
                  <div className="relative">
                    <select
                      id="price-sort-select"
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value as any)}
                      className="h-9 px-4 rounded-full border border-zinc-200 bg-white text-[10px] font-mono tracking-widest text-zinc-600 outline-none cursor-pointer hover:border-zinc-400"
                    >
                      <option value="default">DEFAULT ORDER</option>
                      <option value="price-asc">€ PRICE (LOW-TO-HIGH)</option>
                      <option value="price-desc">€ PRICE (HIGH-TO-LOW)</option>
                    </select>
                  </div>

                  {/* Search query input */}
                  <div className="relative w-full sm:w-48">
                    <input
                      id="search-query-field"
                      type="text"
                      placeholder="SEARCH PRODUCT..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="h-9 w-full rounded-full border border-zinc-200 pl-10 pr-4 text-[10px] font-mono tracking-widest text-zinc-700 bg-white placeholder-zinc-400 outline-none focus:border-orange-500"
                    />
                    <Search
                      size={12}
                      className="absolute left-4 top-3 text-zinc-400"
                    />
                  </div>
                </div>
              </div>

              {/* Core catalog grid list */}
              {filteredList.length === 0 ? (
                <div
                  id="empty-catalog-fallback"
                  className="text-center py-24 bg-white border border-zinc-200/50 rounded-sm"
                >
                  <span className="text-4xl">ø</span>
                  <p className="text-xs text-zinc-400 tracking-widest uppercase mt-3">
                    Nothing satisfies your filter metrics at present.
                  </p>
                  <button
                    id="clear-search-btn"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      setSortOrder("default");
                    }}
                    className="text-xs text-orange-600 font-semibold underline uppercase mt-2 tracking-widest block mx-auto hover:text-orange-700"
                  >
                    RESET QUERY
                  </button>
                </div>
              ) : (
                <div
                  id="product-display-grid"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
                >
                  {filteredList.map((prod) => (
                    <ProductCard
                      key={prod.id}
                      product={prod}
                      currency={currency}
                      onViewDetails={(p) => setSelectedProduct(p)}
                      onAddToBag={(p, col, s) => handleAddToBag(p, col, s)}
                      isWishlisted={wishlist.some((w) => w.id === prod.id)}
                      onToggleWishlist={() => handleToggleWishlist(prod)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Grid Categories Section */}
            <div className="border-t border-zinc-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-white divide-y md:divide-y-0 md:divide-x divide-zinc-200">
              <button
                onClick={() => {
                  setSelectedCategory("apparel");
                  const el = document.getElementById("collection-grid-title");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="p-8 sm:p-10 flex flex-col justify-between h-44 text-left group hover:bg-zinc-50 transition-all duration-300 focus:outline-none"
              >
                <span className="text-[10px] tracking-widest text-[#FF6B35] font-bold uppercase font-mono">
                  01 / Apparel
                </span>
                <div className="flex justify-between items-end w-full">
                  <h3 className="text-xl sm:text-2xl font-serif text-zinc-900 group-hover:translate-x-1 transition-transform duration-300">
                    Dresses & Suits
                  </h3>
                  <span className="text-xs font-mono opacity-30 group-hover:opacity-100 group-hover:text-[#FF6B35] transition-all duration-300">
                    →
                  </span>
                </div>
              </button>

              <button
                onClick={() => {
                  setSelectedCategory("bags");
                  const el = document.getElementById("collection-grid-title");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="p-8 sm:p-10 flex flex-col justify-between h-44 text-left group hover:bg-zinc-50 transition-all duration-300 focus:outline-none bg-zinc-50/50"
              >
                <span className="text-[10px] tracking-widest text-zinc-400 font-bold uppercase font-mono">
                  02 / Accessories
                </span>
                <div className="flex justify-between items-end w-full">
                  <h3 className="text-xl sm:text-2xl font-serif text-zinc-900 group-hover:translate-x-1 transition-transform duration-300">
                    The Leather Edit
                  </h3>
                  <span className="text-xs font-mono opacity-30 group-hover:opacity-100 group-hover:text-[#FF6B35] transition-all duration-300">
                    →
                  </span>
                </div>
              </button>

              <button
                onClick={() => {
                  setSelectedCategory("accessories");
                  const el = document.getElementById("collection-grid-title");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="p-8 sm:p-10 flex flex-col justify-between h-44 text-left group hover:bg-zinc-50 transition-all duration-300 focus:outline-none"
              >
                <span className="text-[10px] tracking-widest text-zinc-400 font-bold uppercase font-mono">
                  03 / Archives
                </span>
                <div className="flex justify-between items-end w-full">
                  <h3 className="text-xl sm:text-2xl font-serif text-zinc-900 group-hover:translate-x-1 transition-transform duration-300">
                    Past Collections
                  </h3>
                  <span className="text-xs font-mono opacity-30 group-hover:opacity-100 group-hover:text-[#FF6B35] transition-all duration-300">
                    →
                  </span>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab("manifesto");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="p-8 sm:p-10 flex flex-col justify-between h-44 text-left group transition-all duration-300 focus:outline-none bg-[#FF6B35] text-white hover:bg-[#e85a2a]"
              >
                <span className="text-[10px] tracking-widest font-bold uppercase opacity-80 font-mono">
                  04 / Community
                </span>
                <div className="flex justify-between items-end w-full">
                  <h3 className="text-xl sm:text-2xl font-serif text-white group-hover:translate-x-1 transition-transform duration-300">
                    Rayo Stories
                  </h3>
                  <span className="text-xs font-mono text-white group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* VIEW B: INTERACTIVE CABINET STATE HARMONIST */}
        {activeTab === "harmonizer" && (
          <div className="animate-in fade-in duration-500">
            <StyleHarmonizer
              onAddMultipleToBag={handleAddMultipleToBag}
              currency={currency}
              onViewProduct={(p) => setSelectedProduct(p)}
            />
          </div>
        )}

        {/* VIEW C: BRAND MANIFESTO */}
        {activeTab === "manifesto" && (
          <div className="animate-in fade-in duration-500">
            <BrandStory />
          </div>
        )}
      </main>

      {/* IMMERSIVE PRODUCT MODAL CONTAINER */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={selectedProduct !== null}
          onClose={() => setSelectedProduct(null)}
          currency={currency}
          onAddToBag={(p, col, s) => {
            handleAddToBag(p, col, s);
            setSelectedProduct(null); // auto dismiss
          }}
          isWishlisted={wishlist.some((w) => w.id === selectedProduct.id)}
          onToggleWishlist={() => handleToggleWishlist(selectedProduct)}
        />
      )}

      {/* SLIDE OUT CHECKOUT BAG DRAWER (Cart) */}
      <div className="lazy-cart-integration">
        {/* We load the drawer component lazily / conditionally */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          cartCount={getCartTotalCount()}
          wishlistCount={wishlist.length}
          onCartToggle={() => setCartOpen(true)}
          onWishlistToggle={() => setWishlistOpen(true)}
          currency={currency}
          setCurrency={setCurrency}
          // Do not display raw, this loads cart states inside CartDrawer
        />
        {/* Full state of the cart drawer goes below */}
        {cartOpen && (
          <div className="cart-drawer-overlay">
            {/* Direct require */}
            <CartDrawer
              isOpen={cartOpen}
              onClose={() => setCartOpen(false)}
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
              currency={currency}
            />
          </div>
        )}
      </div>

      {/* WISHLIST FAVORITES OVERLAY MODAL */}
      {wishlistOpen && (
        <div
          id="wishlist-modal-dimmer"
          className="fixed inset-0 z-50 bg-zinc-950/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setWishlistOpen(false)}
        >
          <div
            id="wishlist-overlay-card"
            className="bg-white w-full max-w-md max-h-[80vh] overflow-y-auto rounded-sm p-6 shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex justify-between items-center border-b border-zinc-100 pb-4 mb-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-zinc-900 uppercase flex items-center gap-2">
                  <Heart
                    className="fill-orange-600 text-orange-600"
                    size={14}
                  />{" "}
                  YOUR SAVED WISHLIST ({wishlist.length})
                </span>
                <button
                  id="close-wishlist-btn"
                  onClick={() => setWishlistOpen(false)}
                  className="p-1 text-zinc-400 hover:text-orange-600 focus:outline-none"
                  aria-label="Close Wishlist"
                >
                  <X size={18} />
                </button>
              </div>

              {wishlist.length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <span className="text-zinc-200 text-3xl">♥</span>
                  <p className="text-[10px] tracking-widest uppercase text-zinc-400 font-light">
                    Your wishlist is empty.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-zinc-100 max-h-[50vh] overflow-y-auto pr-1">
                  {wishlist.map((item) => (
                    <div
                      id={`wish-row-item-${item.id}`}
                      key={item.id}
                      className="py-3 flex gap-4"
                    >
                      <img
                        src={item.primaryImage}
                        alt={item.name}
                        className="w-11 h-14 object-cover rounded-xs border border-zinc-100"
                      />
                      <div className="flex-1 flex flex-col justify-between text-xs">
                        <div>
                          <div className="flex justify-between items-baseline gap-2">
                            <h4 className="font-semibold text-zinc-800 uppercase text-[11px] truncate max-w-[170px]">
                              {item.name}
                            </h4>
                            <span className="font-mono text-zinc-900">
                              {getPriceAndSymbol(item.price)}
                            </span>
                          </div>
                          <p className="text-[9px] text-zinc-400 uppercase tracking-wider font-mono mt-0.5">
                            {item.category}
                          </p>
                        </div>
                        <div className="flex justify-between items-center gap-4 mt-2">
                          <button
                            id={`wish-to-bag-${item.id}`}
                            onClick={() => {
                              handleAddToBag(
                                item,
                                item.swatches[0],
                                item.sizes[0] || "OS",
                              );
                              // Also remove from wishlist to avoid cluttering if preferred, or leave it
                            }}
                            className="bg-zinc-900 hover:bg-orange-600 text-white text-[9px] tracking-widest uppercase font-medium py-1 px-3 rounded-xs flex items-center gap-1 transition-colors"
                          >
                            <ShoppingBag size={10} /> Add to Bag
                          </button>
                          <button
                            id={`wishlist-remove-${item.id}`}
                            onClick={() => handleToggleWishlist(item)}
                            className="text-zinc-400 hover:text-red-500 transition-colors focus:outline-none"
                            title="Delete favorite"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              id="wishlist-dismiss-btn"
              onClick={() => setWishlistOpen(false)}
              className="mt-6 w-full h-11 border border-zinc-200 hover:border-zinc-800 hover:bg-zinc-50 text-[10px] font-semibold tracking-widest uppercase rounded-xs transition-colors"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        </div>
      )}

      {/* FOOTER: Signature credit and Brand coordinates */}
      <footer
        id="rayo-global-footer"
        className="bg-zinc-950 text-zinc-400 pt-16 pb-12 border-t border-zinc-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-zinc-900">
            {/* COL 1: Branding block */}
            <div className="space-y-4">
              <h4 className="text-white text-sm font-light tracking-[0.3em] uppercase">
                Rayo{" "}
                <span className="text-orange-500 font-semibold lowercase tracking-normal">
                  label
                </span>
              </h4>
              <p className="text-zinc-500 text-[11px] leading-relaxed tracking-wide font-light">
                An structural apparel design cooperative. 
              </p>
            </div>

            {/* COL 2: Brand links directory */}
            <div className="space-y-3.5">
              <h5 className="text-white text-[11px] font-semibold tracking-widest uppercase">
                COLLECTIONS
              </h5>
              <ul className="text-[11px] font-light tracking-wide space-y-2">
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("shop");
                      setSelectedCategory("apparel");
                    }}
                    className="hover:text-orange-500 transition-colors"
                  >
                    THE SHAKARA WOMAN
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("shop");
                      setSelectedCategory("bags");
                    }}
                    className="hover:text-orange-500 transition-colors"
                  >
                    COLLECTION
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("shop");
                      setSelectedCategory("accessories");
                    }}
                    className="hover:text-orange-500 transition-colors"
                  >
                    TWO PIECE SET
                  </button>
                </li>
              </ul>
            </div>

            {/* COL 3: Store coordinates */}
            <div className="space-y-3.5">
              <h5 className="text-white text-[11px] font-semibold tracking-widest uppercase">
                STORE LOCATION
              </h5>
              <p className="text-zinc-500 text-[11px] leading-relaxed tracking-wide font-light">
                24, Idahosa Ojo Osagie, Aguda
                <br />
                Surulere, Lagos, Nigeria
                <br />
                rayolabel@gmail.com
              </p>
            </div>
          </div>

          {/* Core metadata copy & licensing */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] tracking-widest font-mono text-zinc-600 uppercase">
            <span>© 2026 RAYO LABEL. ALL RIGHTS PRESERVED.</span>
            <div className="flex gap-4">
              <span>DESIGNED FOR HUMANITY</span>
              <span>•</span>
              <span className="text-zinc-500">BUILT FOR AFRICA</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
