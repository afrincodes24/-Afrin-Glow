export interface Product {
  id: number;
  name: string;
  namebn: string;
  price: number;
  oldPrice: number | null;
  rating: number;
  reviews: number;
  badge: string | null;
  category: string;
  subcategory: string;
  brand: string;
  color: string;
  images: string[];
  description: string;
  descriptionbn: string;
  sizes?: string[];
  skinType?: string;
  stock: number;
  sku: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface Review {
  id: string;
  productId: number;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  approved: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role?: "user" | "admin";
  banned?: boolean;
  joinDate?: string;
}

export interface Order {
  id: string;
  userId?: string;
  items: CartItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "refunded";
  date: string;
  address: string;
  shippingMethod?: string;
  paymentMethod?: string;
  voucher?: string;
  discount?: number;
  refundRequest?: {
    reason: string;
    status: "pending" | "approved" | "rejected";
    adminNote?: string;
    date: string;
  };
}

export interface Voucher {
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minOrder: number;
  expiry: string;
  active: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  message: string;
  timestamp: string;
  isAdmin: boolean;
}

export interface Banner {
  id: string;
  image: string;
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
  active: boolean;
}
