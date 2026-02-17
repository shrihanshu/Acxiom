export type UserRole = 'admin' | 'vendor' | 'user';

export type VendorCategory = 'Catering' | 'Florist' | 'Decoration' | 'Lighting';

export type PaymentMethod = 'Cash' | 'UPI';

export type MembershipDuration = '6months' | '1year' | '2years';

export interface User {
  id: string;
  username: string;
  password: string;
  role: UserRole;
  name?: string;
  email?: string;
  category?: VendorCategory;
}

export interface Product {
  id: string;
  vendorId: string;
  name: string;
  price: number;
  image?: string;
  category: VendorCategory;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  paymentMethod: PaymentMethod;
  customerDetails: CustomerDetails;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface Membership {
  id: string;
  vendorId: string;
  duration: MembershipDuration;
  startDate: Date;
  endDate: Date;
  status: 'active' | 'cancelled' | 'expired';
}

export interface GuestListItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: VendorCategory;
}
