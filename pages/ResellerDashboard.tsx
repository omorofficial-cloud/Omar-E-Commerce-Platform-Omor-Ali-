import React, { useState, useEffect } from 'react';
import { Share2, Wallet, Users, ArrowRight, Package, Camera, MapPin, Mail, Phone, ShoppingBag, LayoutDashboard, FileText, CheckCircle, Zap, ShieldCheck, Globe, LogOut } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS, MOCK_ORDERS, CATEGORIES } from '../constants';
import { UserProfile, UserRole, AuthMode, Product } from '../types';
import AuthModal from '../components/AuthModal';
import OrderFormModal from '../components/OrderFormModal';

const ResellerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'profile'>('dashboard');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Auth State
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  
  // Order Modal State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  
  // Simulated data: Filter orders relevant to this reseller
  // Since MOCK_ORDERS is cleared on load, this will initially be empty until orders are placed.
  // In a real app, we would fetch from API using user.id
  const [myResellerOrders, setMyResellerOrders] = useState(MOCK_ORDERS.filter(o => o.orderType === 'ResellerOrder'));

  useEffect(() => {
    // Persistent Login Logic
    const checkSession = () => {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          if (parsedUser.role === UserRole.RESELLER) {
             setUser(parsedUser);
             setShowAuth(false);
          }
        } catch (e) {
          console.error("Error parsing user session", e);
        }
      }
    };

    checkSession();
    
    // Load local orders if any (to simulate persistence)
    const storedOrders = localStorage.getItem('omar_orders');
    if (storedOrders) {
       const allOrders = JSON.parse(storedOrders);
       setMyResellerOrders(allOrders.filter((o: any) => o.orderType === 'ResellerOrder'));
    }

    window.addEventListener('storage', checkSession);
    return () => window.removeEventListener('storage', checkSession);
  }, []);

  const handleLoginSuccess = (loggedInUser: UserProfile) => {
    if (loggedInUser.role === UserRole.RESELLER) {
      setUser(loggedInUser);
      setShowAuth(false);
    } else {
      // If user logs in but isn't a reseller, reload to redirect properly via AuthModal logic
      window.location.reload();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    window.dispatchEvent(new Event('storage')); // Notify other tabs
    window.location.href = '/';
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
     const file = e.target.files?.[0];
     if (file && user) {
       const reader = new FileReader();
       reader.onloadend = () => {
         const updatedUser = { ...user, photo: reader.result as string };
         setUser(updatedUser);
         // Update persistent storage
         localStorage.setItem('currentUser', JSON.stringify(updatedUser));
         
         // Update User Database
         const allUsersStr = localStorage.getItem('omar_users');
         if(allUsersStr) {
            const allUsers: UserProfile[] = JSON.parse(allUsersStr);
            const userIndex = allUsers.findIndex(u => u.id === user.id);
            if(userIndex > -1) {
               allUsers[userIndex] = updatedUser;
               localStorage.setItem('omar_users', JSON.stringify(allUsers));
            }
         }
       };
       reader.readAsDataURL(file);
     }
  };
  
  const handleResellClick = (product: Product) => {
     setSelectedProduct(product);
     setShowOrderModal(true);
  };

  const filteredProducts = activeCategory === 'All' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  // LANDING PAGE FOR NON-LOGGED IN USERS
  if (!user) {
     return (
        <div className="min-h-screen bg-white">
           {/* Landing Header */}
           <div className="bg-slate-900 text-white pt-24 pb-32 relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                 <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
                    Start Your <span className="text-emerald-400">Reselling Empire</span>
                 </h1>
                 <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
                    Zero investment. 10% guaranteed commission. Access to thousands of premium products. 
                    Join the fastest growing reseller network in Bangladesh.
                 </p>
                 <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button 
                       onClick={() => { setAuthMode('signup-reseller'); setShowAuth(true); }}
                       className="bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-400 transition-all shadow-lg hover:shadow-emerald-500/30"
                    >
                       Join as Reseller Now
                    </button>
                    <button 
                       onClick={() => { setAuthMode('login'); setShowAuth(true); }}
                       className="bg-white/10 backdrop-blur border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
                    >
                       Login to Dashboard
                    </button>
                 </div>
              </div>
           </div>

           {/* Features Grid */}
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 pb-20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-gray-100 text-center group hover:-translate-y-2 transition-transform duration-300">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-600 transition-colors">
                       <Wallet className="text-emerald-600 w-8 h-8 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">High Commissions</h3>
                    <p className="text-gray-500">Earn flat 10% commission on every product you sell. No caps on earnings.</p>
                 </div>
                 <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-gray-100 text-center group hover:-translate-y-2 transition-transform duration-300">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 transition-colors">
                       <ShieldCheck className="text-blue-600 w-8 h-8 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Zero Risk</h3>
                    <p className="text-gray-500">No inventory needed. We handle shipping, delivery, and returns for you.</p>
                 </div>
                 <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-gray-100 text-center group hover:-translate-y-2 transition-transform duration-300">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-600 transition-colors">
                       <Globe className="text-purple-600 w-8 h-8 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Work Anywhere</h3>
                    <p className="text-gray-500">Manage your entire business from your phone. Work from home or on the go.</p>
                 </div>
              </div>
           </div>
           
           <AuthModal 
              isOpen={showAuth} 
              onClose={() => setShowAuth(false)} 
              onLogin={handleLoginSuccess}
              initialMode={authMode}
              restrictTo="reseller"
           />
        </div>
     );
  }

  // MAIN DASHBOARD FOR LOGGED IN RESELLER
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
       {/* Sidebar Navigation */}
       <aside className="w-full md:w-64 bg-white border-r border-gray-200 flex-shrink-0">
          <div className="p-6 border-b border-gray-100 flex flex-col items-center text-center">
             <div className="relative mb-3">
                <img src={user.photo} alt="Profile" className="w-20 h-20 rounded-full object-cover border-4 border-emerald-50" />
                <label className="absolute bottom-0 right-0 bg-emerald-600 text-white p-1.5 rounded-full cursor-pointer hover:bg-emerald-700 border-2 border-white">
                   <Camera size={12} />
                   <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                </label>
             </div>
             <h3 className="font-bold text-gray-900">{user.name}</h3>
             <p className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full mt-1">Verified Reseller</p>
          </div>
          <nav className="p-4 space-y-2">
             <button 
                onClick={() => setActiveTab('dashboard')} 
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-emerald-50 text-emerald-600' : 'text-gray-600 hover:bg-gray-50'}`}
             >
                <LayoutDashboard size={18} /> Dashboard
             </button>
             <button 
                onClick={() => setActiveTab('products')} 
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'products' ? 'bg-emerald-50 text-emerald-600' : 'text-gray-600 hover:bg-gray-50'}`}
             >
                <ShoppingBag size={18} /> Product Catalog
             </button>
             <button 
                onClick={() => setActiveTab('orders')} 
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'orders' ? 'bg-emerald-50 text-emerald-600' : 'text-gray-600 hover:bg-gray-50'}`}
             >
                <Package size={18} /> My Orders (A-Z)
             </button>
             <button 
                onClick={() => setActiveTab('profile')} 
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'profile' ? 'bg-emerald-50 text-emerald-600' : 'text-gray-600 hover:bg-gray-50'}`}
             >
                <FileText size={18} /> My Profile
             </button>
             <button 
                onClick={handleLogout} 
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors text-red-600 hover:bg-red-50"
             >
                <LogOut size={18} /> Logout
             </button>
          </nav>
       </aside>

       <div className="flex-1 p-6 md:p-8 overflow-y-auto">
         {/* DASHBOARD OVERVIEW */}
         {activeTab === 'dashboard' && (
            <div className="max-w-6xl mx-auto animate-fade-in">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <div>
                     <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                     <p className="text-gray-500">Track your earnings and performance.</p>
                  </div>
                  <div className="bg-white px-5 py-2 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                     <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Wallet</p>
                        <p className="text-xl font-bold text-emerald-600">৳2,450</p>
                     </div>
                     <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-800">
                        Withdraw
                     </button>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white rounded-xl p-6 shadow-lg shadow-emerald-900/10">
                     <div className="flex items-center gap-3 mb-2">
                        <Wallet size={20} className="opacity-80"/>
                        <span className="text-sm font-medium opacity-90">Total Earnings</span>
                     </div>
                     <p className="text-3xl font-bold">৳15,200</p>
                     <p className="text-xs opacity-70 mt-2">Lifetime earnings from commissions</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                     <div className="flex items-center gap-3 mb-2">
                        <Package size={20} className="text-blue-500"/>
                        <span className="text-sm font-medium text-gray-500">Total Orders</span>
                     </div>
                     <p className="text-3xl font-bold text-gray-900">{myResellerOrders.length}</p>
                     <p className="text-xs text-green-600 mt-2 font-medium">Verified Sales</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                     <div className="flex items-center gap-3 mb-2">
                        <Users size={20} className="text-purple-500"/>
                        <span className="text-sm font-medium text-gray-500">Pending Payments</span>
                     </div>
                     <p className="text-3xl font-bold text-gray-900">৳850</p>
                     <p className="text-xs text-gray-400 mt-2">To be added to wallet</p>
                  </div>
               </div>

               <div className="bg-white rounded-xl border border-gray-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Monthly Income Graph</h3>
                  <div className="h-64 flex items-end justify-between gap-2 px-4">
                     {[30, 45, 25, 60, 75, 50, 80].map((h, i) => (
                        <div key={i} className="w-full bg-emerald-100 rounded-t-lg relative group h-full flex flex-col justify-end">
                           <div 
                              style={{ height: `${h}%` }} 
                              className="bg-emerald-500 rounded-t-lg transition-all duration-500 group-hover:bg-emerald-600 relative"
                           >
                              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                 ৳{h * 100}
                              </span>
                           </div>
                           <span className="text-xs text-gray-400 text-center mt-2 block">Day {i+1}</span>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         )}

         {/* PRODUCT CATALOG */}
         {activeTab === 'products' && (
            <div className="max-w-7xl mx-auto animate-fade-in">
               <div className="mb-8">
                  <h1 className="text-2xl font-bold text-gray-900">Reseller Product Catalog</h1>
                  <p className="text-emerald-600 font-medium text-sm">✨ Special 10% Discount Applied for You. Buy at Reseller Rate.</p>
               </div>

               {/* Category Filter */}
               <div className="flex gap-2 overflow-x-auto pb-4 mb-6 custom-scrollbar">
                  <button 
                     onClick={() => setActiveCategory('All')}
                     className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${activeCategory === 'All' ? 'bg-slate-900 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                  >
                     All Categories
                  </button>
                  {CATEGORIES.map(cat => (
                     <button 
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${activeCategory === cat ? 'bg-slate-900 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                     >
                        {cat}
                     </button>
                  ))}
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map(product => (
                     // We wrap the ProductCard logic here to override the button action for the dashboard context
                     <div key={product.id} className="relative">
                        <ProductCard 
                           product={product} 
                           mode="reseller" 
                        />
                        <button 
                           onClick={() => handleResellClick(product)}
                           className="absolute bottom-4 right-4 z-10 bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded shadow-lg hover:bg-emerald-700 transition-colors"
                        >
                           Buy for ৳{Math.round(product.price * 0.9)}
                        </button>
                     </div>
                  ))}
                  {filteredProducts.length === 0 && (
                     <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-xl border border-gray-100">
                        No products found in this category.
                     </div>
                  )}
               </div>
            </div>
         )}

         {/* ORDERS (A-Z Tracking) */}
         {activeTab === 'orders' && (
            <div className="max-w-7xl mx-auto animate-fade-in">
               <h1 className="text-2xl font-bold text-gray-900 mb-6">Order Tracking (A-Z)</h1>
               
               <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="overflow-x-auto">
                     <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-bold">
                           <tr>
                              <th className="px-6 py-4">Order ID & Date</th>
                              <th className="px-6 py-4">Product Info</th>
                              <th className="px-6 py-4">Customer Details</th>
                              <th className="px-6 py-4">Delivery Info</th>
                              <th className="px-6 py-4">Admin Status</th>
                              <th className="px-6 py-4">Courier</th>
                              <th className="px-6 py-4">Price Paid</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                           {myResellerOrders.map(order => (
                              <tr key={order.id} className="hover:bg-gray-50">
                                 <td className="px-6 py-4">
                                    <span className="font-bold text-emerald-600 block">{order.id}</span>
                                    <span className="text-xs text-gray-500">{order.date}</span>
                                 </td>
                                 <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                       <div className="w-8 h-8 rounded bg-gray-100 flex-shrink-0">
                                          {/* Mock img */}
                                       </div>
                                       <div>
                                          <p className="font-medium text-gray-900 truncate w-32">{order.productTitle}</p>
                                          <p className="text-xs text-gray-500">Qty: {order.quantity}</p>
                                       </div>
                                    </div>
                                 </td>
                                 <td className="px-6 py-4">
                                    <p className="font-bold text-gray-900">{order.customerName}</p>
                                    <p className="text-xs text-gray-500">{order.mobile}</p>
                                 </td>
                                 <td className="px-6 py-4">
                                    <div className="text-xs space-y-0.5 text-gray-600">
                                       <p><span className="font-bold">Dist:</span> {order.district}</p>
                                       <p><span className="font-bold">Thana:</span> {order.policeStation}</p>
                                       <p><span className="font-bold">Addr:</span> {order.location}</p>
                                    </div>
                                 </td>
                                 <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                       order.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                       {order.status}
                                    </span>
                                 </td>
                                 <td className="px-6 py-4 text-xs">
                                    {order.status === 'Shipped' || order.status === 'Delivered' ? (
                                       <div>
                                          <p className="font-bold text-blue-600">Pathao Courier</p>
                                          <p className="text-gray-400">TRK-88293</p>
                                       </div>
                                    ) : (
                                       <span className="text-gray-400 italic">Processing</span>
                                    )}
                                 </td>
                                 <td className="px-6 py-4">
                                    <span className="font-bold text-emerald-600">৳{order.totalAmount}</span>
                                    <span className="block text-[10px] text-gray-400">(Discounted)</span>
                                 </td>
                              </tr>
                           ))}
                           {myResellerOrders.length === 0 && (
                              <tr>
                                 <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                                    No orders found. Go to Product Catalog to start reselling!
                                 </td>
                              </tr>
                           )}
                        </tbody>
                     </table>
                  </div>
               </div>
            </div>
         )}

         {/* PROFILE INFO */}
         {activeTab === 'profile' && (
            <div className="max-w-3xl mx-auto animate-fade-in">
               <h1 className="text-2xl font-bold text-gray-900 mb-6">My Reseller Profile</h1>
               <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                  <div className="flex items-center gap-6 mb-8 border-b border-gray-100 pb-8">
                     <img src={user.photo} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-emerald-50" />
                     <div>
                        <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                        <p className="text-gray-500">{user.role}</p>
                        <p className="text-xs text-gray-400 mt-1">Joined: {user.joinDate}</p>
                     </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                        <div className="flex items-center gap-2 mt-1 text-gray-900 font-medium">
                           <Mail size={16} className="text-emerald-600" /> {user.email}
                        </div>
                     </div>
                     <div>
                        <label className="text-xs font-bold text-gray-500 uppercase">Phone</label>
                        <div className="flex items-center gap-2 mt-1 text-gray-900 font-medium">
                           <Phone size={16} className="text-emerald-600" /> {user.phone}
                        </div>
                     </div>
                     <div className="md:col-span-2">
                        <label className="text-xs font-bold text-gray-500 uppercase">Address</label>
                        <div className="flex items-center gap-2 mt-1 text-gray-900 font-medium">
                           <MapPin size={16} className="text-emerald-600" /> {user.address || 'Not Provided'}
                        </div>
                     </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-gray-100">
                     <h3 className="font-bold text-gray-900 mb-4">Account Status</h3>
                     <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-3 rounded-lg border border-emerald-100">
                        <CheckCircle size={20} />
                        <div>
                           <p className="font-bold text-sm">Active Reseller Account</p>
                           <p className="text-xs">You are eligible for 10% commission on all products.</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         )}
       </div>

       {/* Reseller Order Modal */}
       {selectedProduct && (
          <OrderFormModal 
             product={selectedProduct}
             quantity={1}
             isOpen={showOrderModal}
             onClose={() => setShowOrderModal(false)}
             customUnitPrice={Math.round(selectedProduct.price * 0.9)} // 10% Discount applied here
          />
       )}
    </div>
  );
};

export default ResellerDashboard;