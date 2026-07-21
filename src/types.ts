export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  price: number;
  category: string; // 'veg' | 'dairy' | 'honey' | 'oil' | 'dates'
  image: string;
  rating: number;
  reviewsCount: number;
  stock: number;
  supplierId: string;
  supplierAr: string;
  supplierEn: string;
  unitAr: string;
  unitEn: string;
  descriptionAr: string;
  descriptionEn: string;
  reviews: Review[];
}

export type OrderStatus = 'pending' | 'preparing' | 'on_way' | 'delivered';

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  customerName: string;
  address: string;
  trackingMilestones: {
    status: OrderStatus;
    time: string;
    completed: boolean;
  }[];
  isRated?: boolean;
}

export interface Notification {
  id: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  time: string;
  type: 'status' | 'stock' | 'system';
  read: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

export type UserRole = 'customer' | 'vendor' | 'admin';
export type AppLanguage = 'ar' | 'en';
