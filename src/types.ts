export interface Product {
  id: string;
  name: string;
  category: 'laptops' | 'accessories' | 'housewares';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  specs: string[];
  inStock: boolean;
  isFeatured?: boolean;
  tag?: string; // e.g. "Best Seller", "New", "Sale"
}

export interface Category {
  id: 'laptops' | 'accessories' | 'housewares';
  name: string;
  description: string;
  image: string;
  itemCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface Order {
  id: string;
  customerName: string;
  shippingAddress: string;
  items: { productName: string; quantity: number; price: number }[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  grandTotal: number;
  status: 'placed' | 'processing' | 'dispatched' | 'delivered';
  date: string;
  estimatedDelivery: string;
}
