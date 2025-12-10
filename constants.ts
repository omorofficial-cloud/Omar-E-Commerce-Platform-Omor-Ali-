
import { Product, Review, Seller, SliderItem, Order } from './types';

export const ADMIN_CREDENTIALS = {
  email: 'omoralishaikhofficial@gmail.com',
  password: 'Omorali@759666#'
};

export const PAYMENT_INFO = {
  bKash: { number: '+880 1700 000000', type: 'Personal' },
  Nagad: { number: '+880 1800 000000', type: 'Merchant' },
  Rocket: { number: '+880 1900 000000', type: 'Personal' },
  Bank: { name: 'City Bank', accountName: 'Omar E-Commerce Ltd.', accountNumber: '123456789012' }
};

// CLEARED DEMO DATA AS REQUESTED
export const MOCK_SELLERS: Seller[] = [];

// Keep Products for UI demonstration, but they will need real sellers eventually
export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Premium Jamdani Saree - Red & Gold',
    category: 'Fashion',
    price: 4500,
    resellMargin: 450,
    image: 'https://images.unsplash.com/photo-1610189012906-4783382c527d?auto=format&fit=crop&q=80&w=500',
    rating: 4.8,
    reviews: 124,
    stock: 12,
    sellerName: 'Deshi Weaves',
    sellerId: 's1', // Requires a seller with this ID to exist or be created
    isVerified: true,
    tags: ['saree', 'traditional', 'women'],
  },
  {
    id: '2',
    title: 'Wireless Earbuds Pro',
    category: 'Electronics',
    price: 2200,
    resellMargin: 200,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=500',
    rating: 4.5,
    reviews: 89,
    stock: 50,
    sellerName: 'TechGadget BD',
    sellerId: 's2',
    isVerified: true,
    tags: ['audio', 'wireless', 'gadget'],
  },
  {
    id: '3',
    title: 'Organic Green Tea (500g)',
    category: 'Groceries',
    price: 850,
    resellMargin: 85,
    image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&q=80&w=500',
    rating: 4.9,
    reviews: 45,
    stock: 100,
    sellerName: 'Sylhet Gardens',
    sellerId: 's3',
    isVerified: false,
    tags: ['tea', 'organic', 'health'],
  },
  {
    id: '4',
    title: 'Men\'s Panjabi - Cotton Slim Fit',
    category: 'Fashion',
    price: 1800,
    resellMargin: 180,
    image: 'https://images.unsplash.com/photo-1626305796248-2c2a07cb2b64?auto=format&fit=crop&q=80&w=500',
    rating: 4.6,
    reviews: 210,
    stock: 25,
    sellerName: 'Fashion House',
    sellerId: 's4',
    isVerified: true,
    tags: ['panjabi', 'men', 'eid'],
  },
  {
    id: '5',
    title: 'Smart Fitness Watch',
    category: 'Electronics',
    price: 3500,
    resellMargin: 350,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=500',
    rating: 4.2,
    reviews: 34,
    stock: 15,
    sellerName: 'Gadget World',
    sellerId: 's5',
    isVerified: true,
    tags: ['watch', 'fitness', 'smart'],
  },
  {
    id: '6',
    title: 'Handcrafted Jute Bag',
    category: 'Accessories',
    price: 1200,
    resellMargin: 150,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=500',
    rating: 4.7,
    reviews: 56,
    stock: 30,
    sellerName: 'Golden Fiber Crafts',
    sellerId: 's6',
    isVerified: true,
    tags: ['jute', 'bag', 'eco'],
  },
];

// CLEARED DEMO ORDERS
export const MOCK_ORDERS: Order[] = [];

export const UPCOMING_PRODUCTS = [
  {
    id: '101',
    title: 'NextGen Smart Glasses',
    image: 'https://images.unsplash.com/photo-1572569028738-411a0977d716?auto=format&fit=crop&q=80&w=500',
    launchDate: 'Nov 15, 2023',
  },
  {
    id: '102',
    title: 'Eco-Friendly Bamboo Speaker',
    image: 'https://images.unsplash.com/photo-1612444530582-fc66183b16f7?auto=format&fit=crop&q=80&w=500',
    launchDate: 'Dec 01, 2023',
  }
];

// CLEARED DEMO REVIEWS
export const MOCK_REVIEWS: Review[] = [];

export const CATEGORIES = [
  'Fashion', 'Electronics', 'Groceries', 'Home & Living', 'Beauty', 'Accessories', 'Sports', 'Toys'
];

export const SLIDES: SliderItem[] = [
  {
    id: 's1',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600',
    title: 'Eid Collection 2024',
    subtitle: 'Up to 40% Off on Traditional Wear'
  },
  {
    id: 's2',
    image: 'https://images.unsplash.com/photo-1498049344249-aec059395938?auto=format&fit=crop&q=80&w=1600',
    title: 'Tech Revolution',
    subtitle: 'Latest Gadgets at Unbeatable Prices'
  },
  {
    id: 's3',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1600',
    title: 'Winter Essentials',
    subtitle: 'Stay Warm in Style'
  }
];

export const DISTRICTS = ['Dhaka', 'Chittagong', 'Sylhet', 'Khulna', 'Rajshahi', 'Barisal', 'Rangpur', 'Mymensingh'];
export const THANAS = ['Mirpur', 'Gulshan', 'Dhanmondi', 'Uttara', 'Motijheel', 'Banani', 'Savar', 'Keraniganj', 'Pahartali', 'Kotwali', 'Srimangal'];

export const REVENUE_DATA = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 1890 },
  { name: 'Jun', value: 2390 },
  { name: 'Jul', value: 3490 },
];

export const SALES_DATA = [
  { name: 'Mon', sales: 40, returns: 2 },
  { name: 'Tue', sales: 30, returns: 1 },
  { name: 'Wed', sales: 20, returns: 3 },
  { name: 'Thu', sales: 27, returns: 2 },
  { name: 'Fri', sales: 18, returns: 1 },
  { name: 'Sat', sales: 23, returns: 4 },
  { name: 'Sun', sales: 34, returns: 1 },
];
