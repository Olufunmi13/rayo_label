import { Product } from './types';

export const HERO_IMAGE = '/src/assets/images/rayo_hero_1782149774331.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'rayo-trench',
    name: 'The Akwete in style',
    description: 'A luxurious two piece set, lined with high-luminance Rayo Signature akwete design. Designed to flow elegantly and whisper luxury with every step.',
    category: 'apparel',
    price: 150000,
    primaryImage: '/src/assets/images/rayo_coat_1782149804399.jpg',
    secondaryImages: [
      '/src/assets/images/rayo_hero_1782149774331.jpg',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop'
    ],
    swatches: [
      { name: 'Signature Orange', hex: '#FF5E00', isOrange: true },
      { name: 'Charcoal Grey', hex: '#2C2F33', isOrange: false }
    ],
    sizes: ['S', 'M', 'L'],
    tag: ' runway exclusive ',
    story: 'Spun from virgin merino wool harvested sustainably, then hand-lined with dyed mulberry silk sourced from ethical family-run mills. The glowing orange interior is a tribute to structural architectural lines reacting to golden hour sunlight.',
    materials: {
      composition: '85% Virgin Wool, 15% Organic Silk Lining',
      origin: 'Ghana',
      sustainability: 'GOTS & OEKO-TEX Certified, 100% natural and biodegradable dyes.'
    },
    highlights: [
      'Tailored structured shoulders for a powerful posture',
      'Breathable climate-adaptive silk lining',
      'Minimalist flowy skirt',
      'Signature orange loop-stitch at collar nape'],
  },
  {
    id: 'rayo-leather-bag',
    name: 'The Sol Leather Bag',
    description: 'Top class and timeless piece.',
    category: 'bags',
    price: 480,
    primaryImage: '/src/assets/images/rayo_bag_1782149788702.jpg',
    secondaryImages: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop'
    ],
    swatches: [
      { name: 'Rayo Amber', hex: '#FF6F00', isOrange: true },
      { name: 'Alabaster Cream', hex: '#F5EFE6', isOrange: false },
      { name: 'Onyx Black', hex: '#111111', isOrange: false }
    ],
    sizes: ['S', 'M', 'L'],
    tag: ' highly limited ',
    story: 'Engineered over nine months in leathercraft ateliers. The bag uses high-purity organic tanning techniques powered exclusively by waste water reclamation, ensuring near-zero ecological carbon footprint.',
    materials: {
      composition: '100% cotton',
      origin: 'Turkey',
      sustainability: 'Tanned using natural chestnut and oak bark extracts. Heavy metal-free.'
    },
    highlights: [
      'Sleek magnetic geometric clasp opening',
      'Three interior expanding pockets plus secure key lanyard',
      'Wearable as cross-body bag, structured clutch or shoulder hold',
      'Discrete laser-engraved edition serial number'
    ]
  },
  {
    id: 'rayo-sunglasses',
    name: 'Bubu',
    description: 'Hyper-structured bold geometric sunglasses carved by CNC mechanics from Italian cellulose acetate. Armed with custom sunset orange high-index lenses that filter glare with spectacular warm ambiance.',
    category: 'accessories',
    price: 195,
    primaryImage: '/src/assets/images/rayo_sunglasses_1782149818551.jpg',
    secondaryImages: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop'
    ],
    swatches: [
      { name: 'Sunset Tint', hex: '#FFA07A', isOrange: true },
      { name: 'Desert Tortoise', hex: '#634731', isOrange: false }
    ],
    sizes: ['OS'],
    tag: ' capsule collection ',
    story: 'Inspired by retro-futuristic travel lines. Each frame undergoes seventy-two hours of tumbling with organic beechwood chips, resulting in an unparalleled mirror-like high-gloss finish.',
    materials: {
      composition: 'Bio-Polymer Cellulose Acetate, CR-39 UV400 Protect Lenses',
      origin: 'Belluno, Italy',
      sustainability: 'Biodegradable wood-pulp base material. Free from synthetic phthalates.'
    },
    highlights: [
      'Full spectrum 100% UVA/UVB protection',
      'Reinforced five-barrel custom heavy-gauge golden hinges',
      'Ultra-lightweight high stiffness organic build',
      'Comes within modular suede protective foldable sleeve'
    ]
  },
  {
    id: 'rayo-slip-dress',
    name: 'Mulberry Silk Slip Dress',
    description: 'A striking bias-cut midi dress spun from liquid drape mulberry silk. Embellished with cross-back micro straps and styled with a draped cowl neck for a cascading silhouette.',
    category: 'apparel',
    price: 310,
    primaryImage: '/src/assets/images/rayo_bag_1782149788702.jpg',
    secondaryImages: [
      'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=600&auto=format&fit=crop'
    ],
    swatches: [
      { name: 'Vibrant Solar', hex: '#FF4F00', isOrange: true },
      { name: 'Earthy Sand', hex: '#DFD3C3', isOrange: false }
    ],
    sizes: ['S', 'M', 'L'],
    tag: ' capsule collection ',
    story: 'Cut on a strict true bias, generating organic vertical ripples that align beautifully to the contours of the wearer. Imbued with deep premium orange dyes that maintain natural color luminescence.',
    materials: {
      composition: '100% Grade 6A Mulberry Silk',
      origin: 'Hangzhou, Sustainable Farms',
      sustainability: 'Zero chemical finishing agents, cruelty-free peace silk harvesting.'
    },
    highlights: [
      'Dramatically dynamic fluid hem line and cowl front drap',
      'Fully adjustable micro criss-cross shoulder straps',
      'Ultra-flat reinforced French seams',
      'Naturally hypoallergenic, moisture-balancing organic silk'
    ]
  },
  {
    id: 'rayo-knit',
    name: 'Ribbed Knit Mock Neck',
    description: 'A classic elevated wardrobe foundation, crafted in heavy-gauge ribbed knit with an architectural mock neck and structural side notches. Seamless fit with an energizing aesthetic.',
    category: 'apparel',
    price: 150,
    primaryImage: '/src/assets/images/rayo_sunglasses_1782149818551.jpg',
    secondaryImages: [
      'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=600&auto=format&fit=crop'
    ],
    swatches: [
      { name: 'Squeeze Mandarin', hex: '#FF8800', isOrange: true },
      { name: 'Chiffon White', hex: '#F9F6F0', isOrange: false }
    ],
    sizes: ['S', 'M', 'L'],
    tag: ' organic fiber ',
    story: 'Knit seamlessly using advanced zero-waste 3D knitting technology. This top completely eliminates structural leftover cuttings, yielding a form-fitting garment of unparalleled structural strength.',
    materials: {
      composition: '92% GOTS Organic Cotton, 8% Recycled Elastane',
      origin: 'Kyoto, Japan',
      sustainability: 'Zero-waste 3D printing process. Recycled high-stretch synthetics.'
    },
    highlights: [
      'Second-skin fit with active four-way stretch memory',
      'Retains crisp structured collar through countless wears',
      'Specially designed breathable ribbing structures at sides',
      'Elegant natural warmth with soft breathable fiber'
    ]
  },
  {
    id: 'rayo-trousers',
    name: 'Sculpt Wide-Leg Trousers',
    description: 'Immaculately tailored high-waisted wide-leg trousers cut from premium structural twill. Clean pressed pleats create long visual lines and a sophisticated minimalist silhouette.',
    category: 'apparel',
    price: 280,
    primaryImage: '/src/assets/images/rayo_sunglasses_1782149818551.jpg',
    secondaryImages: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop'
    ],
    swatches: [
      { name: 'Pitch Black', hex: '#111111', isOrange: false },
      { name: 'Warm Camel', hex: '#B88B58', isOrange: false }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    tag: ' organic fiber ',
    story: 'Engineered as the structural resting counterpart to our high-luminance active orange pieces. The clean, heavy drape anchor balances the silhouette, casting an elegant base layer.',
    materials: {
      composition: '60% Tencel Lyocell, 40% Organic Belgian Linen',
      origin: 'Ghent, Belgium',
      sustainability: 'Rain-watered linen crops. Biodegradable lyocell fiber from managed forests.'
    },
    highlights: [
      'Clean contour flat-front waistband with subtle elasticated back',
      'Tailored crisp crease pleat lines that elongate legs',
      'Deep, functional seamless side pockets',
      'Incredibly soft, skin-friendly flow'
    ]
  },
  {
    id: 'rayo-mules',
    name: 'Suede Pointed Mules',
    description: 'Avant-garde flat slip-on mules handcrafted in ultra-soft premium kid suede. Accented with a sculptural block heel clad in Rayo’s high-gloss bright sunset orange lacquer.',
    category: 'accessories',
    price: 340,
    primaryImage: '/src/assets/images/rayo_sunglasses_1782149818551.jpg',
    secondaryImages: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop'
    ],
    swatches: [
      { name: 'Midnight Suede', hex: '#1A181C', isOrange: false },
      { name: 'Camel Suede', hex: '#C29C77', isOrange: false }
    ],
    sizes: ['37', '38', '39', '40'],
    tag: ' highly limited ',
    story: 'The ultimate sophisticated shoe that maintains sleek clean minimalist front lines, and lets out a shockwave of bright orange color through the geometric wooden heel with every stride.',
    materials: {
      composition: '100% Kid Suede Uppers, Solid Maplewood Heel, Painted lacquer',
      origin: 'Porto, Portugal',
      sustainability: 'Gold Rated leather group sourcing, recycled fiber footbeds.'
    },
    highlights: [
      'Hand-molded anatomical cushioned insole for day-long walking',
      'Signature Rayo Sunset lacquered geometric block heel (4cm)',
      'Clean pointed toe layout creates sleek visual leg extensions',
      'Slip-on ease designed for rapid high-fashion styling'
    ]
  },
  {
    id: 'rayo-scarf',
    name: 'The Horizon Silk Scarf',
    description: 'A lightweight sheer scarf woven from liquid satin finished silk, showcasing a custom graphic representation of sunset horizons, rich warmth, and architectural ray shadows.',
    category: 'accessories',
    price: 120,
    primaryImage: '/src/assets/images/rayo_sunglasses_1782149818551.jpg',
    secondaryImages: [
      'https://images.unsplash.com/photo-1582293001029-e0b53efd3d4d?q=80&w=600&auto=format&fit=crop'
    ],
    swatches: [
      { name: 'Horizon Glow', hex: '#FF6D0A', isOrange: true },
      { name: 'Alabaster Ivory', hex: '#EBEBE4', isOrange: false }
    ],
    sizes: ['OS'],
    tag: ' organic fiber ',
    story: 'Woven with ultra-fine, hand-combed silk. Perfect as a necktie, a hair crown wrap, or a high-chic accent knot tied to the column strap of your Sol Leather Bag.',
    materials: {
      composition: '100% Crepe de Chine Silk',
      origin: 'Lyon, France',
      sustainability: 'Hand-rolled baby hems. Completely non-toxic vegetable inks.'
    },
    highlights: [
      'Exquisite hand-rolled stitched edges',
      'Hypnotizing abstract paint print layout',
      'Generous 90cm x 90cm canvas layout offering endless styling combinations',
      'Ultralight weight of only forty grams'
    ]
  }
];

export const BRAND_MANIFESTO = {
  title: 'Dressed in architectural light.',
  body: 'Rayo label represents the harmonious intersection of pristine structural form and high-amplitude color energy. We believe true elegance does not dwell in the monotonous; it lies in the intentional accent — a vibrant infusion of solar orange breaking through the charcoal silence of the modern skyline. Born in Nigeria, curated for the modern minimalist, Rayo is sustainable, architectural, and completely fearless.',
  pillars: [
    {
      title: 'Structural Architecture',
      desc: 'Sleek, fluid, and structured. Every garment is designed around human ergonomics matched with geometric lines.'
    },
    {
      title: 'Solar Energy',
      desc: 'Our orange is not a mere shade. It is a signature voltage of light, representing optimism, warmth, and artistic defiance.'
    },
    {
      title: 'Ethical Preservation',
      desc: 'We trace our materials from seed to shelf. Zero waste knitting, vegetable cowhide, and chemical-free dyes form our baseline.'
    }
  ]
};

export const MOCK_REVIEWS = [
  { name: 'Collins M.', rating: 5, date: 'June 12, 2026', comment: 'The orange lining inside the Dune Trench is an absolute masterpiece. It feels heavy and luxurious, flowing perfectly when I walk.' },
  { name: 'Adenike K.', rating: 5, date: 'May 28, 2026', comment: 'The Sol Bag has become my daily signature. The titanium clasp is solid, and the orange calfskin gets richer with every wear.' },
  { name: 'Sienna V.', rating: 4, date: 'June 04, 2026', comment: 'Incredibly fast shipping. The custom orange box it came in is almost a piece of furniture itself! Excellent customer service.' }
];
