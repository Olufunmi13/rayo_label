
import { useState } from 'react';
import { Sparkles, Globe, Shield, Leaf, Heart, ArrowRight } from 'lucide-react';
import { BRAND_MANIFESTO } from '../data';

export default function BrandStory() {
  const [activeMaterial, setActiveMaterial] = useState<'silk' | 'wool' | 'leather' | 'cellulose'>('silk');

  const materialsData = {
    silk: {
      name: 'Organic Grade-6A Mulberry Silk',
      purity: 100,
      carbonReduction: '42% lower footprint than synthetic polyester nylon.',
      description: 'Harvested from historical bio-farms in Hangzhou under strict ethical principles. Free from synthetic silicone softeners, giving the fabric a raw liquid flow that breathes actively with your temperature.',
      metricLabel: 'Biodegradable Purity Rating'
    },
    wool: {
      name: 'Sustainable Virgin Merino Wool',
      purity: 92,
      carbonReduction: 'GOTS Certified pasture-fed flocks, carbon offsetted shearing.',
      description: 'Sourced from selected family-owned pastures in Melbourne to Milan. Combed by hand to guarantee extra-long fibers that remain wrinkle-resistant. The orange nap loops are sewn using silk threads to guarantee uncompromised durability.',
      metricLabel: 'Eco Pasture Grass Fed Assurance'
    },
    leather: {
      name: 'Chestnut Vegetable-Tanned Kidskin',
      purity: 100,
      carbonReduction: '100% metal-free, natural tannin extract tanning waste process.',
      description: 'Crafted in Tuscany, Italy using ancient processes that completely exclude chromium dyes. Standard chemical tanning wastes are filtered, treated, and completely repurposed as agricultural organic compost.',
      metricLabel: 'Heavy Metal Free Certificate'
    },
    cellulose: {
      name: 'Bio-Polymer Cellulose Acetate',
      purity: 88,
      carbonReduction: 'Phthalate-free polymer derived exclusively from organic wood pulp.',
      description: 'Pristinely shaped in local ateliers of Belluno, Italy. The acetate is synthesized from cotton linters and softwood pulp. Tumbling frames on pine wood chips for 72 hours results in an everlasting polished gleam.',
      metricLabel: 'Wood-Pulp Bio-Base Content'
    }
  };

  return (
    <section id="brand-story-section" className="py-12 sm:py-20 bg-zinc-900 text-zinc-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quote Block */}
        <div className="border-l-2 border-orange-500 pl-6 sm:pl-8 max-w-3xl mb-16 sm:mb-24 animate-in fade-in duration-700">
          <span className="text-[10px] font-mono tracking-[0.2em] text-orange-400 uppercase block mb-3">
            THE RAYO ETHOS
          </span>
          <p className="text-xl sm:text-3xl font-light tracking-wide text-white leading-relaxed font-sans lowercase">
            &ldquo;We do not dress people to hide them in the crowd. We highlight them in architectural light with pristine structural lines and a silent, fierce infusion of orange.&rdquo;
          </p>
          <span className="block mt-4 text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
            — Curating Principal, Rayo Label Milan
          </span>
        </div>

        {/* Brand Story Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center mb-16 sm:mb-24">
          
          {/* Text Left Column: Narrative & Pillars */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-[10px] font-mono tracking-[0.2em] text-orange-400 uppercase font-semibold">
                OUR HERITAGE
              </span>
              <h3 className="text-2xl sm:text-3xl font-light tracking-wide text-white uppercase mt-2 mb-4">
                {BRAND_MANIFESTO.title}
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed tracking-wide">
                {BRAND_MANIFESTO.body}
              </p>
            </div>

            {/* Core Pillars */}
            <div className="space-y-6">
              {BRAND_MANIFESTO.pillars.map((pil, idx) => (
                <div id={`pillar-row-${idx}`} key={idx} className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-orange-500 font-mono text-xs shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider uppercase text-zinc-100 mb-1">
                      {pil.title}
                    </h4>
                    <p className="text-zinc-500 text-xs font-light leading-relaxed tracking-wide">
                      {pil.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual image placeholder overlay */}
          <div className="lg:col-span-6 relative aspect-video sm:aspect-square md:aspect-4/3 rounded-sm overflow-hidden bg-zinc-800 border border-zinc-800 shadow-2xl">
            <img
              src="/src/assets/images/rayo_hero_1782149774331.jpg"
              alt="Model pose"
              className="absolute inset-0 w-full h-full object-cover opacity-90 transition-all duration-500 hover:scale-103"
              referrerPolicy="no-referrer"
            />
            {/* Dark glass label */}
            <div className="absolute bottom-6 left-6 p-4 bg-zinc-950/80 backdrop-blur-md rounded-xs border border-zinc-800 max-w-xs text-xs">
              <p className="font-semibold uppercase tracking-widest text-[10px] mb-1 flex items-center gap-1.5 text-orange-400">
                <Sparkles size={11} className="text-orange-400" /> MILAN DESIGN STUDIO
              </p>
              <p className="text-zinc-400 font-light leading-relaxed text-[10px]">Where fabric mechanics are simulated and colored samples are certified under true north skylights.</p>
            </div>
          </div>

        </div>

        {/* Interactive Materials Sourcing Atlas */}
        <div className="bg-zinc-950 border border-zinc-800/80 rounded-sm p-6 sm:p-10">
          <div className="border-b border-zinc-800/80 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono tracking-[0.2em] text-orange-400 uppercase font-semibold">
                ECOLOGICAL TRANSPARENCY
              </span>
              <h3 className="text-xl sm:text-2xl font-light tracking-wide text-white uppercase mt-1">
                The Rayo Materials Atlas
              </h3>
            </div>
            <p className="text-zinc-500 text-xs font-light max-w-sm tracking-wide leading-relaxed">
              We completely bypass standard fast-fashion synthetic polymers. Every raw source is catalogued and measured. Click on any material below:
            </p>
          </div>

          {/* Selector Tabs buttons */}
          <div id="materials-atlas-tabs" className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
            {(Object.keys(materialsData) as Array<keyof typeof materialsData>).map((key) => (
              <button
                id={`atlas-${key}-btn`}
                key={key}
                onClick={() => setActiveMaterial(key)}
                className={`py-3 px-4 text-left border rounded-xs transition-all ${
                  activeMaterial === key
                    ? 'border-orange-500 bg-orange-500/5 text-white shadow-md'
                    : 'border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:bg-zinc-900/50'
                }`}
              >
                <span className="block text-[8px] font-mono tracking-widest text-orange-500 uppercase">ATLAS CODE: 0{key === 'silk' ? 1 : key === 'wool' ? 2 : key === 'leather' ? 3 : 4}</span>
                <span className="text-xs font-medium tracking-wide uppercase mt-1 block">
                  {key === 'silk' && 'MULBERRY SILK'}
                  {key === 'wool' && 'MERINO WOOL'}
                  {key === 'leather' && 'VEG TANNED'}
                  {key === 'cellulose' && 'BIO ACETATE'}
                </span>
              </button>
            ))}
          </div>

          {/* Active material details display card */}
          <div id="atlas-details-showcase" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-zinc-900/50 p-6 rounded-xs border border-zinc-800/60 animate-in fade-in duration-500">
            
            {/* Details Left Pane */}
            <div className="md:col-span-8 space-y-4 text-xs tracking-wide">
              <h4 className="text-sm font-semibold tracking-wider uppercase text-zinc-100">
                {materialsData[activeMaterial].name}
              </h4>
              <p className="text-zinc-400 font-light leading-relaxed">
                {materialsData[activeMaterial].description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <div className="bg-zinc-950 p-3 rounded-xs flex items-start gap-2 border border-zinc-800 flex-1">
                  <Leaf className="text-emerald-500 mt-0.5 shrink-0" size={13} />
                  <div>
                    <span className="block text-[9px] font-mono text-zinc-400">OFFSET DISPATCH RATE</span>
                    <span className="block text-[10px] text-zinc-300 font-light mt-1">{materialsData[activeMaterial].carbonReduction}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Gauge Right Pane */}
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full border-4 border-zinc-800 border-t-orange-500 flex flex-col items-center justify-center">
                <span className="text-2xl font-mono font-bold text-white">{materialsData[activeMaterial].purity}%</span>
                <span className="text-[8px] font-mono text-zinc-500 uppercase">purity</span>
              </div>
              <span className="text-[9px] font-mono text-zinc-400 mt-3 tracking-widest uppercase">
                {materialsData[activeMaterial].metricLabel}
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
