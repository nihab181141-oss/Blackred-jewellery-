import heroJewelryBust from '../assets/images/hero_jewelry_bust_1798651341945.jpg';
import productSolarisCuff from '../assets/images/product_solaris_cuff_1798651342354.jpg';
import productSapphireEarrings from '../assets/images/product_sapphire_earrings_1798651343084.jpg';
import productAuroraNecklace from '../assets/images/product_aurora_necklace_1798651344234.jpg';
import productLumiereBangle from '../assets/images/product_lumiere_bangle_1798651343995.jpg';
import atelierCraftsmanship from '../assets/images/atelier_craftsmanship_1798651343332.jpg';

export type JewelryCategory = 'Necklaces' | 'Earrings' | 'Rings & Cuffs' | 'Bracelets';
export type HeroTabKey = 'new' | 'popular' | 'trending';
export type CollectionId = 'solaris' | 'nocturne' | 'lumiere';

export interface JewelryItem {
  id: string;
  code: string;
  name: string;
  category: JewelryCategory;
  collection: CollectionId;
  collectionLabel: string;
  price: number;
  image: string;
  imagePosition?: string;
  useHeroCutoutMask?: boolean;
  metalOptions: string[];
  sizeOptions: string[];
  description: string;
  details: string[];
  availability: string;
}

export interface CollectionInfo {
  id: CollectionId;
  title: string;
  subtitle: string;
  description: string;
  pieceCount: number;
  image: string;
  imagePosition?: string;
}

export const HERO_MEDIA = {
  background: heroJewelryBust,
  atelier: atelierCraftsmanship,
};

export const HERO_TABS: { key: HeroTabKey; label: string; productIds: [string, string] }[] = [
  {
    key: 'new',
    label: 'New Collection',
    productIds: ['solaris-gold-cuff', 'sapphire-diamond'],
  },
  {
    key: 'popular',
    label: 'Popular',
    productIds: ['aurora-layered-chain', 'lumiere-pave-bangle'],
  },
  {
    key: 'trending',
    label: 'Trending',
    productIds: ['celeste-radiant-drop', 'aurelia-cocktail-ring'],
  },
];

export const JEWELRY_CATALOG: JewelryItem[] = [
  {
    id: 'solaris-gold-cuff',
    code: '#LUNA-77',
    name: 'Solaris Gold Cuff',
    category: 'Rings & Cuffs',
    collection: 'solaris',
    collectionLabel: 'Solaris',
    price: 1250,
    image: productSolarisCuff,
    useHeroCutoutMask: true,
    metalOptions: ['18k Yellow & White Gold', '18k Rose Gold', 'Platinum'],
    sizeOptions: ['5', '6', '7', '8'],
    description:
      'A sculptural floral centerpiece uniting brushed 18k yellow gold petals with hand-set white diamond pavé surrounding a cushion-cut fancy yellow diamond.',
    details: [
      '1.45 ct total diamond weight (F-G / VS1)',
      '0.80 ct fancy yellow cushion-cut center',
      'Hand-finished in 18k recycled gold & rhodium trim',
      'Includes signed certificate of authenticity',
    ],
    availability: 'In Stock · Ships in 2 business days',
  },
  {
    id: 'sapphire-diamond',
    code: '#LUNA-84',
    name: 'Sapphire Diamond',
    category: 'Earrings',
    collection: 'nocturne',
    collectionLabel: 'Nocturne',
    price: 3800,
    image: productSapphireEarrings,
    useHeroCutoutMask: true,
    metalOptions: ['Platinum & White Gold', '18k Yellow Gold'],
    sizeOptions: ['One Size'],
    description:
      'Deep royal blue oval sapphires suspended from luminous pavé diamond huggie hoops, calibrated for effortless movement and evening brilliance.',
    details: [
      '3.80 ct matched oval natural Ceylon sapphires',
      '0.92 ct brilliant-cut diamond halos',
      'Solid platinum hinged snap-post closure',
      'Ethically sourced, unheated gemstone pair',
    ],
    availability: 'In Stock · Limited atelier edition',
  },
  {
    id: 'aurora-layered-chain',
    code: '#LUNA-91',
    name: 'Aurora Layered Chain',
    category: 'Necklaces',
    collection: 'lumiere',
    collectionLabel: 'Lumière',
    price: 2950,
    image: productAuroraNecklace,
    metalOptions: ['18k Yellow Gold', '18k Rose Gold'],
    sizeOptions: ['16" – 18"', '18" – 20"'],
    description:
      'Three cascading cable chains anchored by bezel-set pear diamonds that catch ambient candlelight with quiet precision.',
    details: [
      '1.90 ct total pear-shaped natural diamonds',
      'Graduated 16", 17.5", and 19" triple silhouette',
      'Concealed lobster clasp with atelier hallmark',
      'Crafted individually in small seasonal batches',
    ],
    availability: 'In Stock · Ready to dispatch',
  },
  {
    id: 'lumiere-pave-bangle',
    code: '#LUNA-63',
    name: 'Lumière Pavé Bangle',
    category: 'Bracelets',
    collection: 'lumiere',
    collectionLabel: 'Lumière',
    price: 4200,
    image: productLumiereBangle,
    metalOptions: ['18k Rose & Yellow Gold', '18k White Gold'],
    sizeOptions: ['Small (15 cm)', 'Medium (16.5 cm)', 'Large (18 cm)'],
    description:
      'Architectural open-rail cuff pairing warm rose gold and satin yellow gold edges around an uninterrupted channel of baguette-cut diamonds.',
    details: [
      '2.60 ct channel-set baguette diamonds (E-F / VVS2)',
      'Balanced double-bar hinge with safety catch',
      'Mirror-polished interior contour for all-day wear',
      'Complimentary annual ultrasonic polishing',
    ],
    availability: 'Made to Order · 7–10 business days',
  },
  {
    id: 'celeste-radiant-drop',
    code: '#LUNA-52',
    name: 'Celeste Gold Strand',
    category: 'Necklaces',
    collection: 'solaris',
    collectionLabel: 'Solaris',
    price: 3450,
    image: heroJewelryBust,
    imagePosition: '58% 45%',
    metalOptions: ['18k Yellow Gold', '18k Champagne Gold'],
    sizeOptions: ['17"', '19"'],
    description:
      'Our campaign signature: four fine interwoven gold chains fastened with a sculptural diamond clasp designed to drape along the collarbone.',
    details: [
      '24.5 g solid 18k recycled yellow gold',
      '1.15 ct micro-pavé diamond toggle clasp',
      'Wear clasped at the center or swept asymmetrically',
      'Presented in a burgundy velvet collector box',
    ],
    availability: 'In Stock · Campaign centerpiece',
  },
  {
    id: 'aurelia-cocktail-ring',
    code: '#LUNA-48',
    name: 'Aurelia Atelier Piece',
    category: 'Rings & Cuffs',
    collection: 'nocturne',
    collectionLabel: 'Nocturne',
    price: 2150,
    image: productSolarisCuff,
    imagePosition: '50% 50%',
    metalOptions: ['18k Yellow Gold', '18k White Gold'],
    sizeOptions: ['5', '6', '7', '8'],
    description:
      'An intimate variation on the Solaris floral motif, proportioned for everyday luminosity with low-profile sculpted prongs and warm golden fire.',
    details: [
      '0.95 ct total diamond weight',
      'Fancy light yellow radiant center stone',
      'Comfort-fit tapered 18k gold shank',
      'Complimentary first resizing within 12 months',
    ],
    availability: 'In Stock · Ships in 3 business days',
  },
];

export const COLLECTIONS: CollectionInfo[] = [
  {
    id: 'solaris',
    title: 'Solaris',
    subtitle: 'New Collection',
    description:
      'Warm sculptural gold silhouettes and luminous yellow diamond motifs inspired by late-afternoon studio light.',
    pieceCount: 14,
    image: productSolarisCuff,
  },
  {
    id: 'nocturne',
    title: 'Nocturne',
    subtitle: 'Most Popular',
    description:
      'Deep royal sapphires framed by crisp diamond halos, balanced for evening presence and heirloom permanence.',
    pieceCount: 9,
    image: productSapphireEarrings,
  },
  {
    id: 'lumiere',
    title: 'Lumière',
    subtitle: 'Trending Now',
    description:
      'Architectural baguette channels and floating pear diamonds crafted for fluid layering from day to night.',
    pieceCount: 12,
    image: productLumiereBangle,
  },
];

export const CRAFT_PILLARS = [
  {
    title: '18k Recycled Gold',
    description: 'Every piece is cast in traceable solid 18k gold and finished by hand at our private bench.',
  },
  {
    title: 'Conflict-Free Gemstones',
    description: 'Natural diamonds and sapphires individually inspected for cut precision, clarity, and origin.',
  },
  {
    title: 'Lifetime Atelier Care',
    description: 'Complimentary ultrasonic cleaning, prong checks, and satin refinishing for the life of your piece.',
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
