/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Gift, Truck, Lock, CreditCard, ArrowRight, Check, Sparkles } from 'lucide-react';
import { CartItem, ColorSwatch, OrderState } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  currency: 'NGN' | 'USD' | 'EUR' | 'GBP';
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  currency,
}: CartDrawerProps) {
  // Stepper state
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'gifting' | 'payment' | 'receipt'>('cart');
  
  // Shipping input details
  const [shippingDetails, setShippingDetails] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
  });

  // Gift & packaging upgrades state
  const [giftNoteEnabled, setGiftNoteEnabled] = useState(false);
  const [giftNoteText, setGiftNoteText] = useState('');
  const [signaturePackaging, setSignaturePackaging] = useState<'standard' | 'orange_box'>('standard');

  // Load and order completion mock values
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [completedOrderNum, setCompletedOrderNum] = useState('');

  if (!isOpen) return null;

  const currencySymbols = {
    NGN: '₦',
    USD: '$',
    EUR: '€',
    GBP: '£',
  };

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

  const calculateSubtotal = () => {
    const rawSum = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    return rawSum;
  };

  // Convert for calculations
  const subtotalNGN = calculateSubtotal();
  const packagingCostNGN = signaturePackaging === 'orange_box' ? 22500 : 0;
  const subtotalWithPackagingNGN = subtotalNGN + packagingCostNGN;

  // Let's set a free shipping cap at ₦375,000
  const freeShippingThresholdNGN = 375000;
  const deliveryCostNGN = subtotalWithPackagingNGN >= freeShippingThresholdNGN ? 0 : 52500;
  const totalNGN = subtotalWithPackagingNGN + deliveryCostNGN;

  const handleInputChange = (field: keyof typeof shippingDetails, value: string) => {
    setShippingDetails({
      ...shippingDetails,
      [field]: value,
    });
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingPayment(true);
    
    // Smooth delay simulation
    setTimeout(() => {
      setLoadingPayment(false);
      setCompletedOrderNum(`RAYO-${Math.floor(100000 + Math.random() * 900000)}-MILANO`);
      setCheckoutStep('receipt');
    }, 2800);
  };

  const handleExitSuccess = () => {
    // Reset all shopping flows
    onClearCart();
    setCheckoutStep('cart');
    setGiftNoteText('');
    setGiftNoteEnabled(false);
    setSignaturePackaging('standard');
    onClose();
  };

  return (
    <div
      id="cart-overlay-fixed"
      className="fixed inset-0 z-50 bg-zinc-950/40 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      {/* Drawer Card */}
      <div
        id="cart-panel-card"
        className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-400"
        onClick={(e) => e.stopPropagation()}
      >
        {/* TOP COMPARTMENT: Header Controls */}
        <div id="cart-header-top" className="px-5 py-5 border-b border-zinc-100 flex items-center justify-between bg-zinc-50">
          <div className="flex items-center space-x-2.5">
            <h3 className="text-sm font-semibold tracking-[0.25em] text-zinc-900 uppercase">
              {checkoutStep === 'cart' && 'YOUR BAG'}
              {checkoutStep === 'shipping' && 'DELIVERY SPECS'}
              {checkoutStep === 'gifting' && 'EXPERIENCE UPGRADE'}
              {checkoutStep === 'payment' && 'SECURE DEPOSIT'}
              {checkoutStep === 'receipt' && 'ORDER CONFIRMED'}
            </h3>
            {checkoutStep === 'cart' && cartItems.length > 0 && (
              <span className="bg-orange-600 text-white text-[9px] font-mono px-2 py-0.5 rounded-full font-bold">
                {cartItems.length}
              </span>
            )}
          </div>
          <button
            id="dismiss-drawer"
            onClick={onClose}
            className="p-1 px-1.5 rounded-full text-zinc-500 hover:text-orange-600 hover:bg-zinc-100 transition-colors focus:outline-none"
            aria-label="Close Shopping Bag"
          >
            <X size={18} />
          </button>
        </div>

        {/* STEPPER METRIC PROGRESS BAR (Hidden on receipt screen) */}
        {checkoutStep !== 'receipt' && (
          <div id="drawer-stepper-progress" className="grid grid-cols-4 h-1 border-b border-zinc-100">
            <div className={`h-full transition-all duration-300 ${['cart', 'shipping', 'gifting', 'payment'].includes(checkoutStep) ? 'bg-orange-600' : 'bg-zinc-100'}`} />
            <div className={`h-full transition-all duration-300 ${['shipping', 'gifting', 'payment'].includes(checkoutStep) ? 'bg-orange-600' : 'bg-zinc-100'}`} />
            <div className={`h-full transition-all duration-300 ${['gifting', 'payment'].includes(checkoutStep) ? 'bg-orange-600' : 'bg-zinc-100'}`} />
            <div className={`h-full transition-all duration-300 ${['payment'].includes(checkoutStep) ? 'bg-orange-600' : 'bg-zinc-100'}`} />
          </div>
        )}

        {/* MIDDLE SECTION COMPARTMENT: Stepper View Controller */}
        <div id="drawer-scrollable-body" className="flex-1 p-5 overflow-y-auto">
          
          {/* STEP A: ITEM LIST VIEW */}
          {checkoutStep === 'cart' && (
            <div className="space-y-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <span className="text-zinc-300 inline-block font-sans select-none text-4xl">ø</span>
                  <p className="text-xs font-light text-zinc-400 tracking-wider uppercase">Your shopping cabinet is vacant.</p>
                  <button
                    id="resume-shop-nav"
                    onClick={onClose}
                    className="text-xs font-semibold tracking-widest text-orange-600 underline uppercase"
                  >
                    CONTINUE EXPLORING
                  </button>
                </div>
              ) : (
                <>
                  {/* Free shipping banner progress indicator */}
                  <div className="bg-orange-50 border border-orange-100 p-3 rounded-xs flex items-center justify-between gap-3 text-xs text-zinc-700 font-light tracking-wide">
                    {subtotalWithPackagingNGN >= freeShippingThresholdNGN ? (
                      <div className="flex items-center gap-1.5 font-medium text-orange-700">
                        <Sparkles size={13} className="animate-pulse" />
                        <span>Eligible for Complimentary Premium Shipping</span>
                      </div>
                    ) : (
                      <div className="flex-1">
                        Spend <span className="font-mono font-semibold">{getPriceAndSymbol(freeShippingThresholdNGN - subtotalWithPackagingNGN)}</span> more for <strong>complimentary shipping</strong>.
                      </div>
                    )}
                    <Truck size={14} className="text-orange-600 shrink-0" />
                  </div>

                  {/* Cart scrollable items sequence */}
                  <div className="divide-y divide-zinc-100">
                    {cartItems.map((item) => (
                      <div id={`cart-row-item-${item.id}`} key={item.id} className="py-4.5 flex gap-4 first:pt-0">
                        <img
                          src={item.product.primaryImage}
                          alt={item.product.name}
                          className="w-16 h-20 object-cover rounded-xs border border-zinc-100"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 flex flex-col justify-between text-xs">
                          <div>
                            <div className="flex justify-between items-start gap-4">
                              <h4 className="font-medium text-zinc-900 uppercase tracking-wide">
                                {item.product.name}
                              </h4>
                              <button
                                id={`remove-item-${item.id}`}
                                onClick={() => onRemoveItem(item.id)}
                                className="text-zinc-400 hover:text-red-500 transition-colors focus:outline-none"
                                title="Remove item"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[10px] text-zinc-500 tracking-wider">
                              <span className="flex items-center gap-1.5 bg-zinc-50 px-2 py-0.5 rounded-sm">
                                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: item.selectedColor.hex }} />
                                {item.selectedColor.name}
                              </span>
                              <span className="bg-zinc-50 px-2 py-0.5 rounded-sm uppercase font-mono">
                                SIZE: {item.selectedSize}
                              </span>
                            </div>
                          </div>

                          <div className="flex justify-between items-center mt-3">
                            {/* Quantity counters */}
                            <div className="flex items-center border border-zinc-100 bg-zinc-50 rounded-xs">
                              <button
                                id={`decrease-qty-${item.id}`}
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="p-1 px-2 text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 select-none focus:outline-none"
                              >
                                <Minus size={10} />
                              </button>
                              <span className="px-2 font-mono text-[11px] font-medium text-zinc-800 select-none">
                                {item.quantity}
                              </span>
                              <button
                                id={`increase-qty-${item.id}`}
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="p-1 px-2 text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 select-none focus:outline-none"
                              >
                                <Plus size={10} />
                              </button>
                            </div>
                            <span className="font-mono font-medium text-zinc-900">
                              {getPriceAndSymbol(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* STEP B: SHIPPING ADDRESS INPUT FORM */}
          {checkoutStep === 'shipping' && (
            <div className="space-y-4 font-sans text-xs">
              <span className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-semibold">
                COURIER CONSIGNMENT SPECS
              </span>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 mb-1">FIRST NAME</label>
                  <input
                    id="ship-first-name"
                    type="text"
                    required
                    value={shippingDetails.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="w-full border border-zinc-200/80 rounded-xs p-2.5 bg-zinc-50 text-zinc-900 outline-none focus:border-zinc-500 focus:bg-white"
                    placeholder="Alessia"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 mb-1">LAST NAME</label>
                  <input
                    id="ship-last-name"
                    type="text"
                    required
                    value={shippingDetails.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="w-full border border-zinc-200/80 rounded-xs p-2.5 bg-zinc-50 text-zinc-900 outline-none focus:border-zinc-500 focus:bg-white"
                    placeholder="Milano"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-500 mb-1">EMAIL CONTACT</label>
                <input
                  id="ship-email"
                  type="email"
                  required
                  value={shippingDetails.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full border border-zinc-200/80 rounded-xs p-2.5 bg-zinc-50 text-zinc-900 outline-none focus:border-zinc-500 focus:bg-white"
                  placeholder="alessia.milano@luxury.com"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-500 mb-1">RECEIVAL ADDRESS</label>
                <input
                  id="ship-address"
                  type="text"
                  required
                  value={shippingDetails.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="w-full border border-zinc-200/80 rounded-xs p-2.5 bg-zinc-50 text-zinc-900 outline-none focus:border-zinc-500 focus:bg-white"
                  placeholder="Via della Spiga, 12"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 mb-1">TOWN / CITY</label>
                  <input
                    id="ship-city"
                    type="text"
                    required
                    value={shippingDetails.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className="w-full border border-zinc-200/80 rounded-xs p-2.5 bg-zinc-50 text-zinc-900 outline-none focus:border-zinc-500 focus:bg-white"
                    placeholder="Milan"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 mb-1">ZIP / POSTCODE</label>
                  <input
                    id="ship-zip"
                    type="text"
                    required
                    value={shippingDetails.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    className="w-full border border-zinc-200/80 rounded-xs p-2.5 bg-zinc-50 text-zinc-900 outline-none focus:border-zinc-500 focus:bg-white"
                    placeholder="20121"
                  />
                </div>
              </div>

              <div className="bg-zinc-50 p-4 border border-zinc-100 rounded-sm space-y-1.5 mt-2">
                <p className="font-semibold text-zinc-800 flex items-center gap-1">🔒 Complete Encryption Protection</p>
                <p className="text-zinc-500 text-[10px] leading-relaxed">Your address credentials are processed natively inside our secure Sandbox layers and never shared with secondary marketing networks.</p>
              </div>
            </div>
          )}

          {/* STEP C: EXPERIENCE UPGRADE & GIFTING */}
          {checkoutStep === 'gifting' && (
            <div className="space-y-6 text-xs">
              <span className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-semibold border-b border-zinc-100 pb-1.5">
                CURATE YOUR PACKAGING
              </span>

              {/* Packaging choices structure */}
              <div className="space-y-4">
                
                {/* Option 1: Standard flat box packaging */}
                <div
                  id="pack-standard-card"
                  onClick={() => setSignaturePackaging('standard')}
                  className={`border rounded-sm p-4.5 cursor-pointer transition-all ${
                    signaturePackaging === 'standard'
                      ? 'border-zinc-900 bg-zinc-50'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-semibold text-zinc-900 uppercase">Standard Recycled Wrap</span>
                    <span className="font-mono text-zinc-500 font-bold">Free</span>
                  </div>
                  <p className="text-zinc-500 text-[10px] leading-relaxed font-light">Minimalist recyclable tissue paper and double-walled kraft box. Highly sustainable.</p>
                </div>

                {/* Option 2: Rayo Signature Orange Box packaging */}
                <div
                  id="pack-orange-box-card"
                  onClick={() => setSignaturePackaging('orange_box')}
                  className={`border rounded-sm p-4.5 cursor-pointer relative transition-all ${
                    signaturePackaging === 'orange_box'
                      ? 'border-orange-500 bg-orange-50/10'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  {signaturePackaging === 'orange_box' && (
                    <span className="absolute -top-2.5 right-4 bg-orange-600 text-white text-[8px] font-mono font-bold tracking-widest py-0.5 px-2 rounded-full uppercase">
                      UPGRADED CHOICE
                    </span>
                  )}
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-semibold text-zinc-900 uppercase flex items-center gap-1.5">
                      Rayo Signature Orange Box
                    </span>
                    <span className="font-mono text-orange-600 font-bold">{getPriceAndSymbol(22500)}</span>
                  </div>
                  <p className="text-zinc-600 text-[10px] leading-relaxed font-light">
                    Handcrafted heavy rigid paperboard box in our proprietary vibrant orange hue, secured with charcoal flat cotton woven tapes, lined with scented protective sheets. Perfect for gifting.
                  </p>
                </div>

              </div>

              {/* Gift Calligraphy Options */}
              <div className="pt-4 border-t border-zinc-100 space-y-4">
                <span className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-semibold">
                  ENCLOSED GIFT MESSAGE
                </span>

                <div className="flex items-center space-x-3 bg-zinc-50 p-4 rounded-sm border border-zinc-100">
                  <input
                    id="gift-note-toggle-input"
                    type="checkbox"
                    checked={giftNoteEnabled}
                    onChange={(e) => setGiftNoteEnabled(e.target.checked)}
                    className="w-4.5 h-4.5accent-orange-600 cursor-pointer"
                  />
                  <div>
                    <label htmlFor="gift-note-toggle-input" className="font-medium text-zinc-800 cursor-pointer block">
                      Enclose custom gift envelope card
                    </label>
                    <p className="text-zinc-400 text-[10px] mt-0.5 leading-relaxed">Our atelier will scribe your message in calligraphy on textured vanilla cream parchment.</p>
                  </div>
                </div>

                {giftNoteEnabled && (
                  <div className="animate-in slide-in-from-top-2 duration-300 space-y-2">
                    <label className="block text-[10px] font-mono text-zinc-500">YOUR CALLIGRAPHY NOTE (Max 150 chars)</label>
                    <textarea
                      id="gift-note-textarea"
                      rows={3}
                      maxLength={150}
                      value={giftNoteText}
                      onChange={(e) => setGiftNoteText(e.target.value)}
                      placeholder="To the one who lights up my sky, with love. Joy."
                      className="w-full border border-zinc-200 rounded-xs p-3 text-zinc-800 bg-white font-serif italic text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-200"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP D: SECURE PAYMENT GATEWAY */}
          {checkoutStep === 'payment' && (
            <div className="space-y-6">
              
              <div className="bg-zinc-50 border border-zinc-100 p-4 rounded-sm text-center">
                <span className="text-[9px] font-mono tracking-[0.2em] text-zinc-400 block uppercase mb-1">demo checkout system</span>
                <p className="text-xs font-light text-zinc-600 leading-relaxed max-w-[280px] mx-auto">
                  Click below to validate your secure mock transaction. No financial charges will be incurred.
                </p>
              </div>

              <form id="payment-credentials-form" onSubmit={handlePaymentSubmit} className="space-y-4 text-xs">
                
                <span className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-semibold">
                  DEPOSIT METRICS
                </span>

                <div className="space-y-3">
                  <label className="block text-[10px] font-mono text-zinc-500">CREDIT CARD NUMBER</label>
                  <div className="relative">
                    <input
                      id="pay-card-num"
                      type="text"
                      required
                      maxLength={19}
                      className="w-full border border-zinc-200 rounded-xs p-3 pl-11 font-mono tracking-widest text-zinc-900 bg-white"
                      placeholder="4000 1234 5678 9010"
                    />
                    <CreditCard size={15} className="absolute left-4 top-3.5 text-zinc-400" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 mb-1">EXPIRY DATE</label>
                    <input
                      id="pay-card-expiry"
                      type="text"
                      required
                      maxLength={5}
                      className="w-full border border-zinc-200 rounded-xs p-3 font-mono text-center tracking-widest text-zinc-900 bg-white"
                      placeholder="06/29"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 mb-1">SECURITY CODE (CVC)</label>
                    <input
                      id="pay-card-cvc"
                      type="password"
                      required
                      maxLength={3}
                      className="w-full border border-zinc-200 rounded-xs p-3 font-mono text-center tracking-widest text-zinc-900 bg-white"
                      placeholder="•••"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-emerald-600 font-medium bg-emerald-50 border border-emerald-100 p-3 rounded-xs text-[10px]">
                  <Lock size={12} className="shrink-0" />
                  <span>AES-256 Bit Socket Layer Secured Prototypes Protection.</span>
                </div>

                {loadingPayment && (
                  <div className="pt-4 flex flex-col items-center justify-center space-y-3 text-center">
                    <div className="w-8 h-8 rounded-full border-2 border-zinc-200 border-t-orange-600 animate-spin" />
                    <span className="text-[10px] font-mono tracking-widest text-zinc-500 animate-pulse uppercase">TRANSACTING SECURE CONNECTION...</span>
                  </div>
                )}

                <button
                  id="final-slide-pay-btn"
                  type="submit"
                  disabled={loadingPayment}
                  className="w-full h-13 bg-orange-600 hover:bg-zinc-900 text-white text-[11px] font-semibold tracking-widest uppercase rounded-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Lock size={12} />
                  <span>AUTHORIZE DEPOSIT DEEP SECURE</span>
                </button>

              </form>
            </div>
          )}

          {/* STEP E: CHECKOUT SUCCESS RECEIPT PAGE */}
          {checkoutStep === 'receipt' && (
            <div className="py-8 text-center space-y-6 text-xs animate-in zoom-in-95 duration-400">
              
              {/* Checkout animated success circle wrapper */}
              <div className="w-16 h-16 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center mx-auto text-orange-600 animate-bounce">
                <Check size={28} className="stroke-3" />
              </div>

              <div className="space-y-2">
                <h4 className="text-lg font-light tracking-wide text-zinc-900 uppercase">
                  Order Successfully Placed
                </h4>
                <p className="text-zinc-500 text-[11px] font-light tracking-wide max-w-xs mx-auto">
                  A verification confirmation details dossier has been sent to <span className="font-medium text-zinc-900">{shippingDetails.email || 'your email'}</span>.
                </p>
              </div>

              {/* Receipt specification block */}
              <div className="bg-zinc-50/80 p-5 border border-zinc-200/60 rounded-xs text-left font-mono text-[10px] tracking-wide space-y-3">
                <div className="flex justify-between items-baseline border-b border-dashed border-zinc-200 pb-2">
                  <span className="text-zinc-400">TRACKING REF:</span>
                  <span className="font-bold text-zinc-900 uppercase">{completedOrderNum}</span>
                </div>
                <div className="space-y-1">
                  <p className="font-bold uppercase text-[9px] text-zinc-400 mb-1">CONSIGNEE RECIPIENT:</p>
                  <p className="text-zinc-800">{shippingDetails.firstName} {shippingDetails.lastName}</p>
                  <p className="text-zinc-800">{shippingDetails.address}</p>
                  <p className="text-zinc-800">{shippingDetails.city}, {shippingDetails.zipCode}</p>
                </div>
                {signaturePackaging === 'orange_box' && (
                  <p className="text-orange-600 font-semibold uppercase text-[9px] bg-orange-50 p-1 rounded-sm text-center">
                    🍊 RAYO SIGNATURE ORANGE BOX UPGRADE DETAILED
                  </p>
                )}
                <div className="flex justify-between items-baseline border-t border-dashed border-zinc-200 pt-2 text-xs font-sans">
                  <span className="text-zinc-500 font-light lowercase">invoice total paid:</span>
                  <span className="font-mono font-bold text-zinc-950">{getPriceAndSymbol(totalNGN)}</span>
                </div>
              </div>

              {/* Friendly status projection */}
              <div className="bg-orange-50/40 p-4 border border-orange-100 rounded-sm text-zinc-600 font-light max-w-xs mx-auto">
                Our atelier has received your orders. Tailored assembly commences immediately in our Milan production facility. Estimated hand over 3 business days.
              </div>

              <button
                id="receipt-complete-exit-btn"
                onClick={handleExitSuccess}
                className="w-full h-12 bg-zinc-900 hover:bg-orange-600 text-white text-[10px] tracking-widest uppercase font-semibold rounded-xs transition-colors"
              >
                RETURN TO BOUTIQUE RACK
              </button>

            </div>
          )}

        </div>

        {/* BOTTOM COMPARTMENT PANEL: Price Recap and Checkout triggers */}
        {cartItems.length > 0 && ['cart', 'shipping', 'gifting'].includes(checkoutStep) && (
          <div id="cart-footer-bottom" className="px-5 py-5 border-t border-zinc-100 bg-zinc-50 space-y-4">
            
            {/* Price recap grid */}
            <div className="space-y-2 text-xs font-sans">
              <div className="flex justify-between text-zinc-500 font-light">
                <span>Value Subtotal:</span>
                <span className="font-mono">{getPriceAndSymbol(subtotalNGN)}</span>
              </div>
              {signaturePackaging === 'orange_box' && (
                <div className="flex justify-between text-zinc-500 font-light">
                  <span className="flex items-center gap-1">🍊 Upgraded Box:</span>
                  <span className="font-mono">{getPriceAndSymbol(packagingCostNGN)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-500 font-light">
                <span>Carbon-Neutral Dispatch:</span>
                <span className="font-mono">
                  {deliveryCostNGN === 0 ? 'Free' : getPriceAndSymbol(deliveryCostNGN)}
                </span>
              </div>
              <div className="flex justify-between text-zinc-950 font-semibold text-sm border-t border-zinc-200/50 pt-2">
                <span>Invoice Total:</span>
                <span className="font-mono text-orange-600">{getPriceAndSymbol(totalNGN)}</span>
              </div>
            </div>

            {/* Navigation buttons */}
            <div id="checkout-nav-box">
              
              {checkoutStep === 'cart' && (
                <button
                  id="cart-go-to-shipping"
                  onClick={() => setCheckoutStep('shipping')}
                  className="w-full h-13 bg-zinc-950 hover:bg-orange-600 text-white text-[11px] font-semibold tracking-widest uppercase rounded-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>SET DELIVERY CONSIGNMENT</span>
                  <ArrowRight size={13} />
                </button>
              )}

              {checkoutStep === 'shipping' && (
                <div className="flex gap-2.5">
                  <button
                    id="shipping-back-to-cart"
                    onClick={() => setCheckoutStep('cart')}
                    className="w-20 border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:border-zinc-400 text-[10px] tracking-wider uppercase font-medium rounded-xs transition-colors"
                  >
                    BACK
                  </button>
                  <button
                    id="shipping-go-to-gifting"
                    disabled={!shippingDetails.firstName || !shippingDetails.address || !shippingDetails.email}
                    onClick={() => setCheckoutStep('gifting')}
                    className="flex-1 h-13 bg-zinc-950 hover:bg-orange-600 text-white text-[11px] font-semibold tracking-widest uppercase rounded-xs transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    <span>SELECT WRAPPING STYLE</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              )}

              {checkoutStep === 'gifting' && (
                <div className="flex gap-2.5">
                  <button
                    id="gifting-back-to-shipping"
                    onClick={() => setCheckoutStep('shipping')}
                    className="w-20 border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:border-zinc-400 text-[10px] tracking-wider uppercase font-medium rounded-xs transition-colors"
                  >
                    BACK
                  </button>
                  <button
                    id="gifting-go-to-payment"
                    onClick={() => setCheckoutStep('payment')}
                    className="flex-1 h-13 bg-orange-600 hover:bg-zinc-950 text-white text-[11px] font-semibold tracking-widest uppercase rounded-xs transition-colors flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <span>CONTINUE TO MOCK DEPOSIT</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
