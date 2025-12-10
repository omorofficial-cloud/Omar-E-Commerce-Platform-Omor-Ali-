
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Star, Calendar, Phone, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../constants';
import { Seller, UserRole } from '../types';

const SellerProfile: React.FC = () => {
  const { id } = useParams();
  const [seller, setSeller] = useState<Seller | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Try to find in localStorage (Dynamic Sellers)
    const storedUsersStr = localStorage.getItem('omar_users');
    if (storedUsersStr) {
       const users = JSON.parse(storedUsersStr);
       const foundUser = users.find((u: any) => u.id === id && u.role === UserRole.SELLER);
       
       if (foundUser) {
          // Map UserProfile to Seller interface
          setSeller({
             id: foundUser.id,
             name: foundUser.name,
             shopName: foundUser.shopName || foundUser.name,
             logo: foundUser.photo,
             cover: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&q=80&w=1200',
             address: foundUser.address || 'Dhaka, Bangladesh',
             rating: 5.0, // New sellers start with 5
             joinedDate: foundUser.joinDate,
             description: 'Welcome to our official shop on Omar E-commerce.',
             phone: foundUser.phone,
             email: foundUser.email
          });
          setLoading(false);
          return;
       }
    }

    // 2. Fallback if not found
    setLoading(false);
  }, [id]);

  if (loading) {
     return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!seller) {
     return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4">
           <AlertCircle size={48} className="text-gray-300 mb-4" />
           <h2 className="text-xl font-bold text-gray-900">Seller Not Found</h2>
           <p className="text-gray-500">The shop you are looking for does not exist or has been removed.</p>
        </div>
     );
  }

  const sellerProducts = MOCK_PRODUCTS.filter(p => p.sellerId === seller.id || p.sellerName === seller.shopName);

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Cover Photo */}
      <div className="h-48 md:h-64 bg-gray-800 relative">
        <img 
          src={seller.cover} 
          alt="Cover" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row items-start md:items-end gap-6 mb-8">
           {/* Logo */}
           <div className="w-32 h-32 rounded-xl bg-white p-2 shadow-lg -mt-16 md:-mt-0 border border-gray-100 flex-shrink-0">
              <img src={seller.logo} alt={seller.name} className="w-full h-full object-cover rounded-lg" />
           </div>

           <div className="flex-1 w-full">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                 <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                       {seller.shopName || seller.name}
                       <CheckCircle size={20} className="text-emerald-500" fill="white" />
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">{seller.description}</p>
                 </div>
                 <div className="flex gap-3">
                    <button className="flex-1 md:flex-none bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-emerald-700 transition-colors">
                       Follow Shop
                    </button>
                    <button className="flex-1 md:flex-none bg-white border border-gray-200 text-gray-700 px-6 py-2 rounded-lg font-bold hover:bg-gray-50 transition-colors">
                       Message
                    </button>
                 </div>
              </div>

              <div className="flex flex-wrap gap-4 md:gap-8 border-t border-gray-100 pt-4">
                 <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span className="font-bold text-gray-900">{seller.rating}</span> Rating
                 </div>
                 <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="text-gray-400" size={16} />
                    {seller.address}
                 </div>
                 <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="text-gray-400" size={16} />
                    Joined {seller.joinedDate}
                 </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
           {/* Contact Info Sidebar */}
           <div className="md:col-span-1 space-y-6">
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                 <h3 className="font-bold text-gray-900 mb-4 pb-2 border-b">Contact Info</h3>
                 <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-3 text-gray-600">
                       <Phone size={16} className="text-emerald-600" />
                       {seller.phone}
                    </li>
                    <li className="flex items-center gap-3 text-gray-600">
                       <Mail size={16} className="text-emerald-600" />
                       {seller.email}
                    </li>
                 </ul>
              </div>
           </div>

           {/* Products Grid */}
           <div className="md:col-span-3">
              <h2 className="text-xl font-bold text-gray-900 mb-6">All Products ({sellerProducts.length})</h2>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                 {sellerProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                 ))}
                 {sellerProducts.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-xl border border-gray-100">
                       No products found for this seller yet.
                    </div>
                 )}
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default SellerProfile;
