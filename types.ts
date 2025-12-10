import React from 'react';

export enum UserRole {
  CUSTOMER = 'Customer',
  SELLER = 'Seller',
  RESELLER = 'Reseller',
  ADMIN = 'Admin'
}

export type AuthMode = 'login' | 'signup-user' | 'signup-seller' | 'signup-reseller';

export interface UserProfile {
  id: string;
  firstName?: string;
  lastName?: string;
  name: string; // Composite of First + Last
  email: string;
  phone: string;
  countryCode?: string; // New field for Reseller
  address?: string;
  photo: string;
  role: UserRole;
  joinDate: string;
  password?: string; // For mock auth checks
  // Seller specific fields
  shopName?: string;
  // Reseller specific fields
  resellerExp?: boolean;
  marketingExp?: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  image?: string; // Single image for preview/upload
}

export interface Seller {
  id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  shopName?: string;
  logo: string;
  cover: string;
  address: string;
  rating: number;
  joinedDate: string;
  description: string;
  phone: string;
  email: string;
  website?: string;
  facebook?: string;
  linkedin?: string;
  isResellerInterested?: boolean;
  hasResellerExperience?: boolean;
  hasSellerExperience?: boolean; 
  hasMarketingExperience?: boolean;
  marketingKnowledge?: string; 
}

export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  resellMargin: number;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  sellerName: string;
  sellerId: string;
  isVerified: boolean;
  tags?: string[];
  description?: string;
}

export interface Order {
  id: string;
  customerName: string;
  mobile: string;
  location: string;
  district: string;
  upazila: string;
  policeStation: string;
  productTitle: string;
  productId: string;
  quantity: number;
  category: string;
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
  orderType: 'SellerOrder' | 'ResellerOrder' | 'AdminOrder' | 'CustomerOrder'; 
  sellerId?: string;
  resellerId?: string;
  userId?: string; // Linked to UserProfile
  paymentMethod: 'COD' | 'bKash' | 'Nagad' | 'Rocket' | 'Bank';
  notes?: string;
  sellerImage?: string; // For display in history
  productImage?: string; // For display in history
  
  // Tracking specifics
  courierName?: string;
  adminApproval?: 'Pending' | 'Approved' | 'Rejected';
}

export interface StatCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon: React.ReactNode;
  color: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'admin' | 'system';
  text: string;
  timestamp: Date;
}

export interface SliderItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
}