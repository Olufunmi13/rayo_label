import { useState, useEffect } from 'react';
import { Sparkles, Shirt, ShoppingBag, Info, Check, RotateCcw, AlertTriangle } from 'lucide-react';
import { Product, ColorSwatch } from '../types';
import { PRODUCTS } from '../data';

interface StyleHarmonizerProps {
  onAddMultipleToBag: (items: Array<{ product: Product; color: ColorSwatch; size: string }>) => void;
  currency: 'NGN' | 'USD' | 'EUR' | 'GBP';
  onViewProduct: (product: Product) => void;
}

export default function StyleHarmonizer({
  onAddMultipleToBag,
  currency,
  onViewProduct,
}: StyleHarmonizerProps) {
  // Equipped slots
  const [equippedCoat, setEquippedCoat] = useState<Product | null>(PRODUCTS.find(p => p.id === 'rayo-trench') || null);
  const [equippedInner, setEquippedInner] = useState<Product | null>(PRODUCTS.find(p => p.id === 'rayo-knit') || null);
  const [equippedPants, setEquippedPants] = useState<Product | null>(PRODUCTS.find(p => p.id === 'rayo-trousers') || null);
  const [equippedBag, setEquippedBag] = useState<Product | null>(PRODUCTS.find(p => p.id === 'rayo-leather-bag') || null);
  const [equippedAccessory, setEquippedAccessory] = useState<Product | null>(PRODUCTS.find(p => p.id === 'rayo-sunglasses') || null);

  // Selected swatches for equipped items
  const [coatColor, setCoatColor] = useState<ColorSwatch>(PRODUCTS.find(p => p.id === 'rayo-trench')?.swatches[0] || { name: 'Signature Orange', hex: '#FF5E00' });
  const [innerColor, setInnerColor] = useState<ColorSwatch>(PRODUCTS.find(p => p.id === 'rayo-knit')?.swatches[0] || { name: 'Squeeze Mandarin', hex: '#FF8800' });
  const [pantsColor, setPantsColor] = useState<ColorSwatch>(PRODUCTS.find(p => p.id === 'rayo-trousers')?.swatches[0] || { name: 'Pitch Black', hex: '#111111' });
  const [bagColor, setBagColor] = useState<ColorSwatch>(PRODUCTS.find(p => p.id === 'rayo-leather-bag')?.swatches[0] || { name: 'Rayo Amber', hex: '#FF6F00' });
  const [accessoryColor, setAccessoryColor] = useState<ColorSwatch>(PRODUCTS.find(p => p.id === 'rayo-sunglasses')?.swatches[0] || { name: 'Sunset Tint', hex: '#FFA07A' });

  // Evaluation states
  const [harmonyScore, setHarmonyScore] = useState(0);
  const [evaluationTitle, setEvaluationTitle] = useState('');
  const [evaluationDesc, setEvaluationDesc] = useState('');
  const [adviceType, setAdviceType] = useState<'neutral' | 'harmonized' | 'overdose' | 'empty'>('neutral');

  // Multi add state
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Categories lists
  const outerwearList = PRODUCTS.filter(p => p.category === 'apparel' && p.id.includes('trench'));
  const innerList = PRODUCTS.filter(p => p.category === 'apparel' && (p.id.includes('knit') || p.id.includes('slip-dress')));
  const pantsList = PRODUCTS.filter(p => p.category === 'apparel' && p.id.includes('trouser'));
  const bagsList = PRODUCTS.filter(p => p.category === 'bags');
  const accessoriesList = PRODUCTS.filter(p => p.category === 'accessories' || p.category === 'apparel' && (p.id.includes('scarf') || p.id.includes('mule')));

  // Recalculate harmonization score and tips on equipment shifts
  useEffect(() => {
    let orangeCount = 0;
    let totalEquipped = 0;

    const items = [
      { pr: equippedCoat, col: coatColor },
      { pr: equippedInner, col: innerColor },
      { pr: equippedPants, col: pantsColor },
      { pr: equippedBag, col: bagColor },
      { pr: equippedAccessory, col: accessoryColor },
    ];

    items.forEach((item) => {
      if (item.pr) {
        totalEquipped++;
        if (item.col.isOrange) {
          orangeCount++;
        }
      }
    });

    if (totalEquipped === 0) {
      setHarmonyScore(0);
      setEvaluationTitle('Racks Empty');
      setEvaluationDesc('Equip clothing items to evaluate how Rayo signature orange harmonizes with your silhouette.');
      setAdviceType('empty');
      return;
    }

    // Ratio calculation
    const ratio = orangeCount / totalEquipped;

    if (orangeCount === 0) {
      setHarmonyScore(20);
      setEvaluationTitle('Charcoal Silence');
      setEvaluationDesc('A clean minimalist outfit, but missing the Rayo soul. We strongly recommend finishing with an orange accent highlight like our signature Sol Bag or Sunset lenses.');
      setAdviceType('neutral');
    } else if (ratio <= 0.45) {
      // Perfect accent
      setHarmonyScore(96);
      setEvaluationTitle('Immaculate Sun Aura');
      setEvaluationDesc('Absolute harmony. By placing a maximum of one or two vivid solar orange anchors against high-contrast charcoal black or neutral camel, you let the color speak with architectural authority.');
      setAdviceType('harmonized');
    } else if (ratio < 0.75) {
      // Balanced bold
      setHarmonyScore(82);
      setEvaluationTitle('High-Output Saffron');
      setEvaluationDesc('Bold and highly spirited. Multiple orange pieces are integrated. Ensure clean hair and neutral makeup to contrast against the vibrant warmth of this configuration.');
      setAdviceType('harmonized');
    } else {
      // Overdose
      setHarmonyScore(45);
      setEvaluationTitle('Mandarin Saturation');
      setEvaluationDesc('Vibrant energy, but your silhouette may lose structural depth. Try matching an orange top with charcoal linen wide trousers to allow the gaze to ground itself.');
      setAdviceType('overdose');
    }
  }, [
    equippedCoat, equippedInner, equippedPants, equippedBag, equippedAccessory,
    coatColor, innerColor, pantsColor, bagColor, accessoryColor
  ]);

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

  const calculateTotalOutfitCost = () => {
    let cost = 0;
    if (equippedCoat) cost += equippedCoat.price;
    if (equippedInner) cost += equippedInner.price;
    if (equippedPants) cost += equippedPants.price;
    if (equippedBag) cost += equippedBag.price;
    if (equippedAccessory) cost += equippedAccessory.price;
    return cost;
  };

  // Add all equipped to shopping bag
  const handleCheckoutOutfit = () => {
    const batchList: Array<{ product: Product; color: ColorSwatch; size: string }> = [];
    if (equippedCoat) batchList.push({ product: equippedCoat, color: coatColor, size: 'M' });
    if (equippedInner) batchList.push({ product: equippedInner, color: innerColor, size: 'M' });
    if (equippedPants) batchList.push({ product: equippedPants, color: pantsColor, size: 'M' });
    if (equippedBag) batchList.push({ product: equippedBag, color: bagColor, size: 'OS' });
    if (equippedAccessory) batchList.push({ product: equippedAccessory, color: accessoryColor, size: 'OS' });

    if (batchList.length > 0) {
      onAddMultipleToBag(batchList);
      setAddedSuccess(true);
      setTimeout(() => setAddedSuccess(false), 3500);
    }
  };

  const handleResetOutfit = () => {
    setEquippedCoat(PRODUCTS.find(p => p.id === 'rayo-trench') || null);
    setEquippedInner(PRODUCTS.find(p => p.id === 'rayo-knit') || null);
    setEquippedPants(PRODUCTS.find(p => p.id === 'rayo-trousers') || null);
    setEquippedBag(PRODUCTS.find(p => p.id === 'rayo-leather-bag') || null);
    setEquippedAccessory(PRODUCTS.find(p => p.id === 'rayo-sunglasses') || null);

    setCoatColor(PRODUCTS.find(p => p.id === 'rayo-trench')?.swatches[0] || { name: 'Signature Orange', hex: '#FF5E00' });
    setInnerColor(PRODUCTS.find(p => p.id === 'rayo-knit')?.swatches[0] || { name: 'Squeeze Mandarin', hex: '#FF8800' });
    setPantsColor(PRODUCTS.find(p => p.id === 'rayo-trousers')?.swatches[0] || { name: 'Pitch Black', hex: '#111111' });
    setBagColor(PRODUCTS.find(p => p.id === 'rayo-leather-bag')?.swatches[0] || { name: 'Rayo Amber', hex: '#FF6F00' });
    setAccessoryColor(PRODUCTS.find(p => p.id === 'rayo-sunglasses')?.swatches[0] || { name: 'Sunset Tint', hex: '#FFA07A' });
  };

  return (
    <section id="style-harmonizer-section" className="py-8 sm:py-12 bg-zinc-50 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro copy */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-orange-600 font-semibold">
            interactive creative utility
          </span>
          <h2 className="text-3xl font-light tracking-wide text-zinc-950 uppercase mt-2 mb-3">
            The SHAKARA WOMAN
          </h2>
          {/* <p className="text-zinc-500 text-xs font-light leading-relaxed tracking-wide">
            Our orange is not a mere color; it is a vector of architectural energy. Mix structural darks with high-luminance solar accents and review your outfits synchronization score with our real-time fashion curator.
          </p> */}
        </div>

        {/* Master layout grid */}
        <div id="harmonizer-builder-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: VISUAL MANNEQUIN RACK (Col spans 5) */}
          <div className="lg:col-span-5 bg-white border border-zinc-200/80 rounded-sm p-6 sm:p-8 flex flex-col justify-between items-center min-h-[500px] shadow-sm relative">
            
            <div className="absolute top-4 left-4">
              <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">silhouette rack</span>
            </div>

            <button
              id="reset-outfit-btn"
              onClick={handleResetOutfit}
              className="absolute top-4 right-4 text-zinc-400 hover:text-orange-600 p-1.5 rounded-full hover:bg-zinc-100 transition-colors focus:outline-none"
              title="Reset Silhouette"
            >
              <RotateCcw size={14} />
            </button>

            {/* Mannequin Rack with layering */}
            <div className="w-full flex-1 flex flex-col items-center justify-center space-y-6 py-6 border-b border-zinc-100">
              
              {/* Accessory slots */}
              <div className="flex justify-center gap-6 w-full mb-2">
                
                {/* Accessory Icon Card Overlay */}
                <div
                  onClick={() => equippedAccessory && onViewProduct(equippedAccessory)}
                  className={`w-18 h-18 cursor-pointer rounded-sm border flex flex-col items-center justify-center p-2 transition-all duration-300 relative ${
                    equippedAccessory ? 'border-orange-200 bg-orange-50/10' : 'border-zinc-100 bg-zinc-50'
                  }`}
                >
                  <span className="text-[7px] font-mono text-zinc-400 uppercase block mb-1">ACCESSORY</span>
                  {equippedAccessory ? (
                    <img src={equippedAccessory.primaryImage} alt="equipped acc" className="w-9 h-9 object-cover rounded-xs" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="text-zinc-300 text-[10px]">Empty</span>
                  )}
                  {equippedAccessory && (
                    <span
                      className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full border border-white"
                      style={{ backgroundColor: accessoryColor.hex }}
                    />
                  )}
                </div>

                {/* Handbag Slot Card Overlay */}
                <div
                  onClick={() => equippedBag && onViewProduct(equippedBag)}
                  className={`w-18 h-18 cursor-pointer rounded-sm border flex flex-col items-center justify-center p-2 transition-all duration-300 relative ${
                    equippedBag ? 'border-orange-200 bg-orange-50/10' : 'border-zinc-100 bg-zinc-50'
                  }`}
                >
                  <span className="text-[7px] font-mono text-zinc-400 uppercase block mb-1">HANDBAG</span>
                  {equippedBag ? (
                    <img src={equippedBag.primaryImage} alt="equipped bag" className="w-9 h-9 object-cover rounded-xs" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="text-zinc-300 text-[10px]">Empty</span>
                  )}
                  {equippedBag && (
                    <span
                      className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full border border-white"
                      style={{ backgroundColor: bagColor.hex }}
                    />
                  )}
                </div>

              </div>

              {/* Main Silhouette Stack */}
              <div className="relative w-full max-w-[200px] aspect-2/3 bg-zinc-50 p-4 border border-dashed border-zinc-200 rounded-sm flex flex-col items-center justify-center select-none overflow-hidden group">
                
                {equippedCoat ? (
                  <img
                    src={equippedCoat.primaryImage}
                    alt="outerwear"
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                ) : equippedInner ? (
                  <img
                    src={equippedInner.primaryImage}
                    alt="inner"
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="text-center">
                    <Shirt size={32} className="mx-auto text-zinc-300 mb-2" />
                    <span className="text-[10px] font-mono text-zinc-400 block tracking-widest uppercase">Silhouette vacant</span>
                  </div>
                )}

                {/* Orange linear filters indicating the infusion accentuation */}
                <div className="absolute inset-0 bg-linear-to-t from-orange-600/10 to-transparent mix-blend-overlay pointer-events-none" />

                {/* Quick item hover details list */}
                <div className="absolute bottom-0 inset-x-0 bg-zinc-950/80 backdrop-blur-xs p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-left text-white text-[9px] tracking-wider space-y-1">
                  <p className="font-mono text-orange-400 uppercase">Layered Outfit:</p>
                  {equippedCoat && <p>• Outer: {equippedCoat.name}</p>}
                  {equippedInner && <p>• Foundation: {equippedInner.name}</p>}
                  {equippedPants && <p>• Lower: {equippedPants.name}</p>}
                </div>

              </div>

              {/* Lower layer details */}
              <div className="flex gap-4">
                {equippedCoat && (
                  <div className="text-center">
                    <span className="text-[9px] text-zinc-400 block font-mono">DUNE COVERAGE</span>
                    <span className="inline-block mt-1 w-3 h-3 rounded-full border border-zinc-300" style={{ backgroundColor: coatColor.hex }} />
                  </div>
                )}
                {equippedInner && (
                  <div className="text-center">
                    <span className="text-[9px] text-zinc-400 block font-mono">INNER FOUNDATION</span>
                    <span className="inline-block mt-1 w-3 h-3 rounded-full border border-zinc-300" style={{ backgroundColor: innerColor.hex }} />
                  </div>
                )}
              </div>

            </div>

            {/* Total outfit monetary cost */}
            <div className="w-full pt-4 flex justify-between items-baseline">
              <span className="text-[10px] font-mono tracking-wider text-zinc-400">COMBINED OUTLAY:</span>
              <span className="text-sm font-mono font-bold text-zinc-900">
                {getPriceAndSymbol(calculateTotalOutfitCost())}
              </span>
            </div>

          </div>

          {/* COLUMN 2: COORDINATION SLOTS & ADVICE (Col spans 7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Score & Curatorial Feedback panel */}
            <div className="bg-zinc-950 text-white p-6 sm:p-8 rounded-sm shadow-md flex flex-col sm:flex-row items-center gap-6 sm:gap-8 border-l-4 border-orange-600">
              
              {/* Circular animated gauge */}
              <div className="relative text-center shrink-0">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#1C1C1E"
                    strokeWidth="4"
                    fill="transparent"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#FF5E00"
                    strokeWidth="5"
                    fill="transparent"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 - (251.2 * harmonyScore) / 100}
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-mono font-bold text-white mb-0.5">{harmonyScore}%</span>
                  <span className="text-[8px] font-mono tracking-widest text-orange-400 uppercase">HARMONIST</span>
                </div>
              </div>

              {/* Text curator assessment */}
              <div className="flex-1 space-y-2">
                <span className="text-[9px] font-mono tracking-[0.2em] text-orange-500 font-semibold uppercase block">VIRTUAL CURATOR RATING:</span>
                <h4 className="text-base font-light tracking-wide text-zinc-50 uppercase flex items-center gap-2">
                  {evaluationTitle}
                  {adviceType === 'harmonized' && <Sparkles className="text-orange-500" size={13} />}
                  {adviceType === 'overdose' && <AlertTriangle className="text-amber-500 animate-pulse" size={13} />}
                </h4>
                <p className="text-[11px] text-zinc-400 tracking-wide font-light leading-relaxed">
                  {evaluationDesc}
                </p>
              </div>

            </div>

            {/* Interactive Slot Pickers */}
            <div className="bg-white border border-zinc-200/80 rounded-sm p-6 sm:p-8 space-y-6 shadow-sm">
              <span className="block text-[10px] font-mono tracking-[0.2em] text-zinc-400 uppercase font-semibold border-b border-zinc-100 pb-2">
                OUTSET LAYER PREFERENCES
              </span>

              {/* Slot 1: OUTERWEAR COAT */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">SLOT 01: OUTER COVERNMENT</label>
                  {equippedCoat && (
                    <span className="text-[10px] text-zinc-400 font-light">{getPriceAndSymbol(equippedCoat.price)}</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <select
                    id="outerwear-slot-select"
                    value={equippedCoat ? equippedCoat.id : 'none'}
                    onChange={(e) => {
                      const sel = PRODUCTS.find(p => p.id === e.target.value);
                      setEquippedCoat(sel || null);
                      if (sel) setCoatColor(sel.swatches[0]);
                    }}
                    className="flex-1 text-xs font-mono tracking-wide border border-zinc-200 p-2.5 rounded-xs bg-white text-zinc-800 focus:outline-none focus:border-zinc-500"
                  >
                    <option value="none">— VESTIMENTUM EMPTY —</option>
                    {outerwearList.map(item => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>

                  {/* Swatches selector for active outer */}
                  {equippedCoat && (
                    <div className="flex items-center gap-1">
                      {equippedCoat.swatches.map((sw) => (
                        <button
                          id={`harmonizer-coat-swatch-${sw.name.replace(/\s+/g, '-').toLowerCase()}`}
                          key={sw.name}
                          onClick={() => setCoatColor(sw)}
                          className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            coatColor.name === sw.name ? 'border-zinc-800 scale-110' : 'border-zinc-200'
                          }`}
                          title={sw.name}
                        >
                          <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: sw.hex }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Slot 2: FOUNDATION INNER */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">SLOT 02: INNER FOUNDATION</label>
                  {equippedInner && (
                    <span className="text-[10px] text-zinc-400 font-light">{getPriceAndSymbol(equippedInner.price)}</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <select
                    id="innerwear-slot-select"
                    value={equippedInner ? equippedInner.id : 'none'}
                    onChange={(e) => {
                      const sel = PRODUCTS.find(p => p.id === e.target.value);
                      setEquippedInner(sel || null);
                      if (sel) setInnerColor(sel.swatches[0]);
                    }}
                    className="flex-1 text-xs font-mono tracking-wide border border-zinc-200 p-2.5 rounded-xs bg-white text-zinc-800 focus:outline-none focus:border-zinc-500"
                  >
                    <option value="none">— FOUNDATIONAL DRESS EMPTY —</option>
                    {innerList.map(item => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>

                  {/* Swatches selector for active inner */}
                  {equippedInner && (
                    <div className="flex items-center gap-1">
                      {equippedInner.swatches.map((sw) => (
                        <button
                          id={`harmonizer-inner-swatch-${sw.name.replace(/\s+/g, '-').toLowerCase()}`}
                          key={sw.name}
                          onClick={() => setInnerColor(sw)}
                          className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            innerColor.name === sw.name ? 'border-zinc-800 scale-110' : 'border-zinc-200'
                          }`}
                          title={sw.name}
                        >
                          <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: sw.hex }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Slot 3: HIGH WAIST PANTS */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">SLOT 03: LOWER ANCHOR</label>
                  {equippedPants && (
                    <span className="text-[10px] text-zinc-400 font-light">{getPriceAndSymbol(equippedPants.price)}</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <select
                    id="pants-slot-select"
                    value={equippedPants ? equippedPants.id : 'none'}
                    onChange={(e) => {
                      const sel = PRODUCTS.find(p => p.id === e.target.value);
                      setEquippedPants(sel || null);
                      if (sel) setPantsColor(sel.swatches[0]);
                    }}
                    className="flex-1 text-xs font-mono tracking-wide border border-zinc-200 p-2.5 rounded-xs bg-white text-zinc-800 focus:outline-none focus:border-zinc-500"
                  >
                    <option value="none">— LOWER COVERAGE EMPTY —</option>
                    {pantsList.map(item => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>

                  {/* Swatches for lower */}
                  {equippedPants && (
                    <div className="flex items-center gap-1">
                      {equippedPants.swatches.map((sw) => (
                        <button
                          id={`harmonizer-pants-swatch-${sw.name.replace(/\s+/g, '-').toLowerCase()}`}
                          key={sw.name}
                          onClick={() => setPantsColor(sw)}
                          className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            pantsColor.name === sw.name ? 'border-zinc-800 scale-110' : 'border-zinc-200'
                          }`}
                          title={sw.name}
                        >
                          <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: sw.hex }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Slot 4: LUXURY BAG */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">SLOT 04: CARRY ACCESSORY</label>
                  {equippedBag && (
                    <span className="text-[10px] text-zinc-400 font-light">{getPriceAndSymbol(equippedBag.price)}</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <select
                    id="bag-slot-select"
                    value={equippedBag ? equippedBag.id : 'none'}
                    onChange={(e) => {
                      const sel = PRODUCTS.find(p => p.id === e.target.value);
                      setEquippedBag(sel || null);
                      if (sel) setBagColor(sel.swatches[0]);
                    }}
                    className="flex-1 text-xs font-mono tracking-wide border border-zinc-200 p-2.5 rounded-xs bg-white text-zinc-800 focus:outline-none focus:border-zinc-500"
                  >
                    <option value="none">— HANDBAG VACANT —</option>
                    {bagsList.map(item => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>

                  {/* Swatches for luxury bag */}
                  {equippedBag && (
                    <div className="flex items-center gap-1">
                      {equippedBag.swatches.map((sw) => (
                        <button
                          id={`harmonizer-bag-swatch-${sw.name.replace(/\s+/g, '-').toLowerCase()}`}
                          key={sw.name}
                          onClick={() => setBagColor(sw)}
                          className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            bagColor.name === sw.name ? 'border-zinc-800 scale-110' : 'border-zinc-200'
                          }`}
                          title={sw.name}
                        >
                          <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: sw.hex }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Slot 5: HARNESS OR SCARF ACCESSORY */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">SLOT 05: HEADWEAR / VISUAL ACCENT</label>
                  {equippedAccessory && (
                    <span className="text-[10px] text-zinc-400 font-light">{getPriceAndSymbol(equippedAccessory.price)}</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <select
                    id="accessory-slot-select"
                    value={equippedAccessory ? equippedAccessory.id : 'none'}
                    onChange={(e) => {
                      const sel = PRODUCTS.find(p => p.id === e.target.value);
                      setEquippedAccessory(sel || null);
                      if (sel) setAccessoryColor(sel.swatches[0]);
                    }}
                    className="flex-1 text-xs font-mono tracking-wide border border-zinc-200 p-2.5 rounded-xs bg-white text-zinc-800 focus:outline-none focus:border-zinc-500"
                  >
                    <option value="none">— EYEWEAR OR SILK ACCENT VACANT —</option>
                    {accessoriesList.map(item => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>

                  {/* Swatches for accessory */}
                  {equippedAccessory && (
                    <div className="flex items-center gap-1">
                      {equippedAccessory.swatches.map((sw) => (
                        <button
                          id={`harmonizer-acc-swatch-${sw.name.replace(/\s+/g, '-').toLowerCase()}`}
                          key={sw.name}
                          onClick={() => setAccessoryColor(sw)}
                          className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            accessoryColor.name === sw.name ? 'border-zinc-800 scale-110' : 'border-zinc-200'
                          }`}
                          title={sw.name}
                        >
                          <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: sw.hex }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Main Action CTA: Add entire look to Bag */}
            <button
              id="buy-entire-outfit-btn"
              onClick={handleCheckoutOutfit}
              disabled={!equippedCoat && !equippedInner && !equippedPants && !equippedBag && !equippedAccessory}
              className={`w-full h-14 text-xs font-semibold tracking-[0.2em] uppercase rounded-xs transition-colors flex items-center justify-center gap-2 ${
                addedSuccess
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-orange-600 hover:bg-zinc-950 text-white shadow-md'
              } disabled:opacity-50 disabled:pointer-events-none`}
            >
              {addedSuccess ? (
                <>
                  <Check size={14} className="stroke-3" />
                  <span>ENTIRE SYNCED LOOK ADDED!</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={14} />
                  <span>ADD ENTIRE COORDINATED LOOK TO BAG</span>
                </>
              )}
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
