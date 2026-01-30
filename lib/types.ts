export interface User {
  id: string;
  email: string;
  name: string;
  role: 'buyer' | 'farmer';
  photoURL?: string;
  location?: string;
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string; // 'lb', 'bunch', 'doz', 'each'
  category: string;
  images: string[];
  farmerId: string;
  farmerName: string;
  farmName: string;
  farmLocation: string;
  stockQuantity: number;
  status: 'active' | 'out-of-stock' | 'inactive';
  organic: boolean;
  harvestDate?: Date;
  shelfLife?: string;
  tags: string[];
  rating?: number;
  reviewCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed';
  deliveryAddress: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  productId: string;
  productName: string;
  farmerId: string;
  farmerName: string;
  quantity: number;
  price: number;
  unit: string;
  total: number;
}

export interface Payout {
  id: string;
  farmerId: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  method: string;
  accountNumber: string;
  createdAt: Date;
  processedAt?: Date;
}

export interface Review {
  id: string;
  productId: string;
  customerId: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}
