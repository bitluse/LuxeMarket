export interface Product {
  id: number;
  name: string;
  price: number;
  category: 'home' | 'fashion' | 'accessories';
  image: string;
  description: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Minimalist Watch',
    price: 289,
    category: 'accessories',
    image: '/images/product-1.jpg',
    description: 'A timeless piece featuring a slim profile, genuine leather strap, and precise Japanese movement. Water-resistant up to 30m.',
    isBestseller: true,
  },
  {
    id: 2,
    name: 'Leather Tote',
    price: 445,
    category: 'fashion',
    image: '/images/product-2.jpg',
    description: 'Handcrafted from full-grain Italian leather. Spacious interior with a detachable pouch and gold-tone hardware.',
    isNew: true,
  },
  {
    id: 3,
    name: 'Ceramic Vase Set',
    price: 128,
    category: 'home',
    image: '/images/product-3.jpg',
    description: 'Set of three handcrafted ceramic vases in matte white and terracotta finishes. Perfect for dried florals.',
    isNew: true,
  },
  {
    id: 4,
    name: 'Linen Throw',
    price: 165,
    category: 'home',
    image: '/images/product-4.jpg',
    description: '100% Belgian linen throw blanket. Pre-washed for softness and naturally temperature regulating.',
    isBestseller: true,
  },
  {
    id: 5,
    name: 'Brass Lamp',
    price: 380,
    category: 'home',
    image: '/images/product-5.jpg',
    description: 'Mid-century inspired table lamp with solid brass base and black linen shade. Dimmable LED included.',
  },
  {
    id: 6,
    name: 'Wool Rug',
    price: 890,
    category: 'home',
    image: '/images/product-6.jpg',
    description: 'Hand-woven New Zealand wool rug with geometric pattern. Available in multiple sizes.',
  },
  {
    id: 7,
    name: 'Marble Tray',
    price: 145,
    category: 'home',
    image: '/images/product-7.jpg',
    description: 'Carrara marble serving tray with brass handles. Each piece is unique with natural veining.',
    isNew: true,
  },
  {
    id: 8,
    name: 'Silk Scarf',
    price: 195,
    category: 'fashion',
    image: '/images/product-8.jpg',
    description: '100% mulberry silk scarf with hand-rolled edges. Features an exclusive print designed in-house.',
    isBestseller: true,
  },
  {
    id: 9,
    name: 'Leather Wallet',
    price: 125,
    category: 'accessories',
    image: '/images/product-9.jpg',
    description: 'Slim bifold wallet crafted from vegetable-tanned leather. Holds 8 cards plus cash with RFID protection.',
  },
  {
    id: 10,
    name: 'Santal Candle',
    price: 68,
    category: 'home',
    image: '/images/product-10.jpg',
    description: 'Hand-poured soy candle with notes of sandalwood, vanilla, and amber. 60-hour burn time.',
    isNew: true,
  },
  {
    id: 11,
    name: 'Gold Chain Necklace',
    price: 320,
    category: 'accessories',
    image: '/images/product-11.jpg',
    description: '14k gold-plated chain necklace with lobster clasp. Waterproof and tarnish-resistant.',
    isBestseller: true,
  },
  {
    id: 12,
    name: 'Desk Organizer',
    price: 85,
    category: 'home',
    image: '/images/product-12.jpg',
    description: 'Minimalist desk organizer in matte black steel. Three compartments for pens, notes, and accessories.',
  },
];

export const categories = [
  { id: 'all', name: 'All' },
  { id: 'home', name: 'Home' },
  { id: 'fashion', name: 'Fashion' },
  { id: 'accessories', name: 'Accessories' },
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Interior Designer',
    avatar: '/images/avatar-1.jpg',
    quote: 'The quality of these pieces is exceptional. My clients always ask where I source from. LuxeMarket has become my go-to.',
    rating: 5,
  },
  {
    id: 2,
    name: 'James Chen',
    role: 'Creative Director',
    avatar: '/images/avatar-2.jpg',
    quote: 'Impeccable curation and fast shipping. The minimalist watch exceeded my expectations in every way.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    role: 'Fashion Blogger',
    avatar: '/images/avatar-3.jpg',
    quote: 'Finally found a store that understands understated luxury. Every piece feels thoughtfully selected.',
    rating: 5,
  },
];
