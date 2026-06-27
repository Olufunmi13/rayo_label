

import { useState } from 'react';
import { ShoppingBag, Heart, HelpCircle, Menu, X, Landmark } from 'lucide-react';

interface NavbarProps {
  activeTab: 'shop' | 'harmonizer' | 'manifesto';
  setActiveTab: (tab: 'shop' | 'harmonizer' | 'manifesto') => void;
  cartCount: number;
  wishlistCount: number;
  onCartToggle: () => void;
  onWishlistToggle: () => void;
  currency: 'NGN' |'USD' | 'EUR' | 'GBP';
  setCurrency: (curr: 'NGN' |'USD' | 'EUR' | 'GBP') => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  wishlistCount,
  onCartToggle,
  onWishlistToggle,
  currency,
  setCurrency,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);

  const navItems = [
    { id: 'shop', label: 'SHAKARA WOMAN' },
    { id: 'harmonizer', label: 'TRENDING PIECES' },
    { id: 'manifesto', label: 'ABOUT US' },
  ] as const;

  const currencySymbols = {
    NGN: '₦ NGN',
    USD: '$ USD',
    EUR: '€ EUR',
    GBP: '£ GBP',
  };

  return (
    <header id="rayo-header" className="sticky top-0 z-40 bg-zinc-50/80 backdrop-blur-md border-b border-zinc-200/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile Menu Icon */}
          <div className="flex md:hidden">
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-zinc-700 hover:text-orange-600 transition-colors focus:outline-none p-1"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Desktop Navigation links */}
          <nav id="desktop-nav" className="hidden md:flex space-x-8 lg:space-x-12">
            {navItems.map((item) => (
              <button
                id={`nav-${item.id}`}
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative py-2 text-xs font-medium tracking-[0.16em] transition-all duration-300 ${
                  activeTab === item.id
                    ? 'text-zinc-950 font-semibold'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-orange-600 dynamic-bar" />
                )}
              </button>
            ))}
          </nav>

          {/* Brand Logo */}
          <div className="flex-1 md:flex-none text-center">
            <button
              id="brand-logo-btn"
              onClick={() => setActiveTab('shop')}
              className="inline-block group focus:outline-none"
            >
              <h1 className="text-lg sm:text-xl font-light tracking-[0.35em] text-zinc-900 group-hover:text-orange-600 transition-colors duration-500 font-sans uppercase">
                Rayo <span className="text-orange-600 font-semibold lowercase tracking-normal">label</span>
              </h1>
            </button>
          </div>

          {/* Right Accessories (Currency, Wishlist, Cart) */}
          <div id="nav-accessories" className="flex items-center space-x-3 sm:space-x-6">
            
            {/* Currency Switcher */}
            <div className="relative hidden sm:inline-block">
              <button
                id="currency-switch-btn"
                onClick={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
                className="flex items-center space-x-1 text-[10px] font-medium tracking-widest text-zinc-500 hover:text-zinc-950 transition-colors focus:outline-none"
              >
                <Landmark size={12} className="text-zinc-400" />
                <span>{currencySymbols[currency]}</span>
              </button>

              {showCurrencyDropdown && (
                <div id="currency-dropdown" className="absolute right-0 mt-3 w-28 bg-white border border-zinc-200/80 shadow-xl rounded-sm py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  {(Object.keys(currencySymbols) as Array<keyof typeof currencySymbols>).map((curr) => (
                    <button
                      id={`currency-select-${curr}`}
                      key={curr}
                      onClick={() => {
                        setCurrency(curr);
                        setShowCurrencyDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-[10px] tracking-wider transition-colors ${
                        currency === curr
                          ? 'bg-zinc-100 text-orange-600 font-medium'
                          : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                      }`}
                    >
                      {currencySymbols[curr]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              id="wishlist-trigger"
              onClick={onWishlistToggle}
              className="relative p-2 text-zinc-700 hover:text-orange-600 hover:scale-105 transition-all focus:outline-none"
              aria-label="View Wishlist"
            >
              <Heart size={20} className={wishlistCount > 0 ? 'fill-orange-600 text-orange-600' : ''} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-zinc-950 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center scale-95 border border-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button (Orange pill) */}
            <button
              id="cart-trigger"
              onClick={onCartToggle}
              className="relative flex items-center space-x-2 p-1 px-2.5 sm:px-3 bg-zinc-900 text-white hover:bg-orange-600 hover:scale-105 rounded-full transition-all duration-300 focus:outline-none shadow-sm"
              aria-label="View Bag"
            >
              <ShoppingBag size={14} className="text-zinc-100" />
              <span className="text-[10px] font-mono tracking-widest hidden xs:inline uppercase">BAG</span>
              <span className="bg-orange-600 text-white text-[9px] font-semibold font-mono w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div id="mobile-menu-overlay" className="md:hidden bg-zinc-50 border-t border-zinc-200/80 px-6 py-8 space-y-6 animate-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <button
                id={`mobile-nav-${item.id}`}
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left text-sm font-light tracking-[0.2em] py-2 transition-colors ${
                  activeTab === item.id ? 'text-orange-600 font-medium pl-2 border-l-2 border-orange-600' : 'text-zinc-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-zinc-200 flex justify-between items-center">
            <span className="text-[10px] tracking-wider text-zinc-400">CURRENCY</span>
            <div className="flex space-x-2">
              {(Object.keys(currencySymbols) as Array<keyof typeof currencySymbols>).map((curr) => (
                <button
                  id={`mobile-currency-${curr}`}
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-3 py-1 text-[10px] rounded-sm tracking-wider uppercase border transition-colors ${
                    currency === curr
                      ? 'bg-zinc-900 border-zinc-900 text-white'
                      : 'border-zinc-300 text-zinc-600'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
