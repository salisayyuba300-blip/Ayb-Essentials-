import { Product, Category, Review } from './types';

export const WHATSAPP_NUMBER = "2347088112308";
export const PHONE_DISPLAY = "07088112308";
export const BUSINESS_NAME = "AYB Essentials";

export const categories: Category[] = [
  {
    id: 'laptops',
    name: 'Premium Laptops',
    description: 'High-performance laptops for work, study, and creative professionals.',
    image: 'https://images.unsplash.com/photo-1496181130207-d33279644ba4?auto=format&fit=crop&q=80&w=800',
    itemCount: 12
  },
  {
    id: 'accessories',
    name: 'Computer Accessories',
    description: 'Enhance your productivity with ergonomic and advanced accessories.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=800',
    itemCount: 24
  },
  {
    id: 'housewares',
    name: 'Modern Housewares',
    description: 'Premium housewares and kitchen essentials that elevate your living space.',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800',
    itemCount: 18
  }
];

export const products: Product[] = [
  {
    id: 'lap-01',
    name: 'ProBook Sleek Elite Intel i7',
    category: 'laptops',
    price: 480000,
    originalPrice: 520000,
    rating: 4.8,
    reviewsCount: 34,
    image: 'https://images.unsplash.com/photo-1496181130207-d33279644ba4?auto=format&fit=crop&q=80&w=800',
    description: 'The ProBook Sleek Elite offers extreme performance in an ultra-thin chassis. Designed with premium materials and finished with gold accents to match your style.',
    specs: [
      'Intel Core i7 12th Gen',
      '16GB DDR5 RAM',
      '512GB NVMe PCIe M.2 SSD',
      '14" UHD Borderless Screen',
      'Up to 10 hours battery life'
    ],
    inStock: true,
    isFeatured: true,
    tag: 'Best Seller'
  },
  {
    id: 'lap-02',
    name: 'Vanguard Gaming & Creator Laptop',
    category: 'laptops',
    price: 650000,
    rating: 4.9,
    reviewsCount: 21,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=800',
    description: 'Unleash your creativity and gaming prowess. Powered by dedicated graphics and an ultra-fast refresh rate display.',
    specs: [
      'AMD Ryzen 9 Processor',
      '32GB Dual-Channel DDR5 RAM',
      '1TB Gen4 SSD Storage',
      'NVIDIA RTX 4060 GPU (8GB)',
      '15.6" QHD 165Hz IPS Display'
    ],
    inStock: true,
    isFeatured: true,
    tag: 'Trending'
  },
  {
    id: 'lap-03',
    name: 'AYB Ultra-Portability Notebook',
    category: 'laptops',
    price: 320000,
    originalPrice: 350000,
    rating: 4.6,
    reviewsCount: 45,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
    description: 'A feather-light companion for everyday tasks. Get things done on the go without carrying a heavy load.',
    specs: [
      'Intel Core i5 Processor',
      '8GB LPDDR5 RAM',
      '256GB SSD Storage',
      '13.3" IPS Anti-Glare Display',
      'Super lightweight (1.1kg)'
    ],
    inStock: true,
    tag: 'Special Offer'
  },
  {
    id: 'acc-01',
    name: 'AYB Gold-Accent Mechanical Keyboard',
    category: 'accessories',
    price: 38000,
    originalPrice: 45000,
    rating: 4.7,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=800',
    description: 'Elevate your typing experience. Tactile, clicky keys wrapped in a robust housing with premium gold-plated keycap accents.',
    specs: [
      'Tactile Brown Switches',
      'Chroma RGB Underglow & Backlight',
      'Premium Gold/Navy Keycaps Included',
      'Double-shot PBT Keycaps',
      'Detachable USB Type-C Cable'
    ],
    inStock: true,
    isFeatured: true,
    tag: 'New Arrival'
  },
  {
    id: 'acc-02',
    name: 'Precision Master Wireless Mouse',
    category: 'accessories',
    price: 24000,
    rating: 4.8,
    reviewsCount: 112,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=800',
    description: 'Ergonomic mouse designed to reduce wrist fatigue while delivering pixel-perfect responsiveness.',
    specs: [
      'Dual-mode (Bluetooth & 2.4Ghz Wireless)',
      'High-precision 16,000 DPI Sensor',
      'Ergonomic thumb-rest grip',
      'Fast charging via USB-C',
      'Customizable macro side-buttons'
    ],
    inStock: true,
    isFeatured: true,
    tag: 'Staff Pick'
  },
  {
    id: 'acc-03',
    name: 'Immersive ANC Pro Headset',
    category: 'accessories',
    price: 45000,
    originalPrice: 55000,
    rating: 4.5,
    reviewsCount: 56,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    description: 'Block out background noise and focus entirely on your work. Studio-quality audio with comfortable leatherette ear cushions.',
    specs: [
      'Active Noise Cancellation (ANC)',
      '40mm Dynamic Audio Drivers',
      'Up to 40 hours battery life',
      'Multipoint Bluetooth connection',
      'Built-in HD voice microphone'
    ],
    inStock: true
  },
  {
    id: 'hw-01',
    name: 'Modern Matte Thermal Vacuum Flask',
    category: 'housewares',
    price: 18000,
    originalPrice: 22000,
    rating: 4.9,
    reviewsCount: 120,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800',
    description: 'Stay hydrated in style. Keeps your hot beverages steaming for 24 hours and cold drinks chilled for up to 36 hours.',
    specs: [
      'Double-walled 18/8 food-grade Stainless Steel',
      'Premium matte dark navy finish with gold lid detail',
      '100% Leakproof & Condensation-free',
      'BPA-free & non-toxic materials',
      'Generous 1000ml capacity'
    ],
    inStock: true,
    isFeatured: true,
    tag: 'Best Seller'
  },
  {
    id: 'hw-02',
    name: 'Luxury Gold-Trim Ceramic Dinnerware Set',
    category: 'housewares',
    price: 75000,
    rating: 4.7,
    reviewsCount: 29,
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800',
    description: 'Make every meal special. This elegant ceramic dinnerware set is finished with delicate, genuine-gold hand-painted rims.',
    specs: [
      'Complete 16-piece set for 4 settings',
      'Made from durable high-temperature porcelain',
      'Scratch-resistant glaze protection',
      'Hand-crafted gold plating detailing',
      'Elegant modern shape design'
    ],
    inStock: true,
    isFeatured: true,
    tag: 'Luxury Edition'
  },
  {
    id: 'hw-03',
    name: 'Minimalist Multi-Mode Coffee Machine',
    category: 'housewares',
    price: 125000,
    originalPrice: 140000,
    rating: 4.8,
    reviewsCount: 18,
    image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?auto=format&fit=crop&q=80&w=800',
    description: 'Start your mornings with perfect barista-style coffee at home. Easy one-touch controls with an elegant design.',
    specs: [
      '19 Bar high-pressure pump',
      'Compatible with ground coffee & standard pods',
      'Built-in adjustable milk frother',
      'Energy-saving auto shutoff',
      'Removable 1.5L water tank'
    ],
    inStock: true,
    tag: 'Limited Deal'
  }
];

export const reviews: Review[] = [
  {
    id: 'rev-01',
    name: 'Chinedu Okafor',
    role: 'Software Engineer',
    rating: 5,
    comment: 'The Vanguard Gaming laptop is an absolute beast! I use it for programming and gaming, and it handles everything like a breeze. Excellent customer service from AYB Essentials too, they delivered to Lagos in under 24 hours!',
    date: 'June 12, 2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rev-02',
    name: 'Amina Bello',
    role: 'Interior Designer',
    rating: 5,
    comment: 'The Luxury Gold-Trim Dinnerware is stunning! It matches my kitchen perfectly. It is durable, beautiful, and feels very premium. The vacuum flask also keeps my tea hot all day long. Highly recommended!',
    date: 'May 28, 2026',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rev-03',
    name: 'Tunde Adebayo',
    role: 'Tech Enthusiast',
    rating: 4,
    comment: 'Got the Gold-Accent mechanical keyboard and the ergonomic mouse. Beautiful workmanship and very satisfying clicks. Shipping was fast, and the 48-hour return policy gave me great peace of mind.',
    date: 'June 02, 2026',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  }
];
