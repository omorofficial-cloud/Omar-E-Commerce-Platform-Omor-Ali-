import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Package, DollarSign, TrendingUp, AlertTriangle, LayoutDashboard, Store, ShoppingBag, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { SALES_DATA, MOCK_ORDERS } from '../constants';
import { StatCardProps, UserRole, UserProfile, AuthMode } from '../types';
import AuthModal from '../components/AuthModal';

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, trend, trendUp }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-full ${color} bg-opacity-10`}>
        {icon}
      </div>
      {trend && (
         <span className={`text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {trend}
         </span>
      )}
    </div>
    <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
  </div>
);

const SellerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'shop'>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  
  // Auth State for Landing Page
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');

  useEffect(() => {
    // Permanent Login Check
    const checkSession = () => {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        if (user.role === UserRole.SELLER) {
          setIsAuthenticated(true);
          setCurrentUser(user);
        }
      }
    };

    checkSession();
    // Listen for login events from other components
    window.addEventListener('storage', checkSession);
    return () => window.removeEventListener('storage', checkSession);
  }, []);

  const handleLoginSuccess = (loggedInUser: UserProfile) => {
    if (loggedInUser.role === UserRole.SELLER) {
      setCurrentUser(loggedInUser);
      setIsAuthenticated(true);
      setShowAuth(false);
    }
  };

  const myOrders = MOCK_ORDERS.filter(o => currentUser && o.sellerId === currentUser.id);

  if (!isAuthenticated || !currentUser) {
     return (
        <div className="min-h-screen bg-white">
           {/* Seller Landing Page */}
           <div className="bg-slate-900 text-white pt-24 pb-32 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                 <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
                    Grow Your Business with <br/><span className="text-emerald-400">Omar Commerce</span>
                 </h1>
                 <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
                    Join thousands of sellers reaching millions of customers across Bangladesh. 
                    Powerful tools, nationwide delivery, and dedicated support.
                 </p>
                 <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button 
                       onClick={() => { setAuthMode('signup-seller'); setShowAuth(true); }}
                       className="bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-400 transition-all shadow-lg hover:shadow-emerald-500/30 flex items-center justify-center gap-2"
                    >
                       Start Selling <ArrowRight size={20} />
                    </button>
                    <button 
                       onClick={() => { setAuthMode('login'); setShowAuth(true); }}
                       className="bg-white/10 backdrop-blur border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
                    >
                       Seller Login
                    </button>
                 </div>
              </div>
           </div>

           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 pb-20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-gray-100 text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                       <Store className="text-blue-600 w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Your Own Store</h3>
                    <p className="text-gray-500">Create a professional online store with your brand identity in minutes.</p>
                 </div>
                 <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-gray-100 text-center">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                       <TrendingUp className="text-emerald-600 w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Reach Millions</h3>
                    <p className="text-gray-500">Access our vast customer base and reseller network to boost sales.</p>
                 </div>
                 <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-gray-100 text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                       <Zap className="text-purple-600 w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Payments</h3>
                    <p className="text-gray-500">Get paid directly to your bank or mobile wallet with transparent tracking.</p>
                 </div>
              </div>
           </div>

           <AuthModal 
              isOpen={showAuth} 
              onClose={() => setShowAuth(false)} 
              onLogin={handleLoginSuccess}
              initialMode={authMode}
              restrictTo="seller"
           />
        </div>
     );
  }

  // Use current user data for shop display
  const shopName = currentUser.shopName || `${currentUser.name}'s Shop`;
  const shopAddress = currentUser.address || 'Address not set';
  const shopLogo = currentUser.photo;
  const shopCover = 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&q=80&w=1200'; // Default

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
             <h1 className="text-2xl font-bold text-gray-900">Seller Dashboard</h1>
             <p className="text-gray-500">Welcome back, {shopName}</p>
          </div>
          <div className="flex gap-2">
             <button 
               onClick={() => setActiveTab('dashboard')} 
               className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2 ${activeTab === 'dashboard' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
             >
                <LayoutDashboard size={16} /> Overview
             </button>
             <button 
               onClick={() => setActiveTab('orders')} 
               className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2 ${activeTab === 'orders' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
             >
                <ShoppingBag size={16} /> Orders
             </button>
             <button 
               onClick={() => setActiveTab('shop')} 
               className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2 ${activeTab === 'shop' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
             >
                <Store size={16} /> Shop Settings
             </button>
          </div>
        </div>

        {activeTab === 'dashboard' && (
           <>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <StatCard 
                  title="Total Revenue" 
                  value="৳0" 
                  icon={<DollarSign size={24} className="text-emerald-600" />} 
                  color="bg-emerald-600"
                  trend="+0%"
                  trendUp={true}
                />
                <StatCard 
                  title="Orders" 
                  value={myOrders.length.toString()} 
                  icon={<Package size={24} className="text-blue-600" />} 
                  color="bg-blue-600"
                  trend="0%"
                  trendUp={true}
                />
                 <StatCard 
                  title="Low Stock Items" 
                  value="0" 
                  icon={<AlertTriangle size={24} className="text-orange-600" />} 
                  color="bg-orange-600"
                />
                <StatCard 
                  title="Avg. Order Value" 
                  value="৳0" 
                  icon={<TrendingUp size={24} className="text-purple-600" />} 
                  color="bg-purple-600"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Weekly Sales Performance</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={SALES_DATA}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                        <Tooltip 
                          contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                        />
                        <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="returns" fill="#ef4444" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
                    <button onClick={() => setActiveTab('orders')} className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">View All</button>
                  </div>
                  <div className="space-y-4">
                    {myOrders.length > 0 ? myOrders.slice(0, 5).map((order) => (
                      <div key={order.id} className="flex items-center justify-between pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 font-bold text-xs">
                             {order.id.split('-')[1]}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 truncate w-32">{order.productTitle}</p>
                            <p className="text-xs text-gray-500">{order.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-gray-900">৳{order.totalAmount}</p>
                          <span className="text-[10px] bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">{order.status}</span>
                        </div>
                      </div>
                    )) : (
                       <p className="text-sm text-gray-500 text-center py-4">No recent orders.</p>
                    )}
                  </div>
                </div>
              </div>
           </>
        )}

        {activeTab === 'orders' && (
           <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                 <h2 className="text-lg font-bold text-gray-900">My Shop Orders</h2>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                       <tr>
                          <th className="px-6 py-4">Order ID</th>
                          <th className="px-6 py-4">Product</th>
                          <th className="px-6 py-4">Customer</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Total</th>
                          <th className="px-6 py-4">Action</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                       {myOrders.map(order => (
                          <tr key={order.id}>
                             <td className="px-6 py-4 font-medium">{order.id}</td>
                             <td className="px-6 py-4">{order.productTitle}</td>
                             <td className="px-6 py-4">
                                {order.customerName}<br/>
                                <span className="text-xs text-gray-400">{order.mobile}</span>
                             </td>
                             <td className="px-6 py-4">
                                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">{order.status}</span>
                             </td>
                             <td className="px-6 py-4 font-bold">৳{order.totalAmount}</td>
                             <td className="px-6 py-4">
                                <button className="text-emerald-600 hover:underline font-medium">View</button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
                 {myOrders.length === 0 && <div className="p-8 text-center text-gray-500">No orders found.</div>}
              </div>
           </div>
        )}

        {activeTab === 'shop' && (
           <div className="max-w-4xl bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Shop Configuration</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <div>
                       <label className="block text-sm font-bold text-gray-700 mb-1">Shop Name</label>
                       <input type="text" defaultValue={shopName} className="w-full p-2 border border-gray-200 rounded-lg" />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                       <textarea placeholder="Tell us about your shop..." rows={3} className="w-full p-2 border border-gray-200 rounded-lg"></textarea>
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-700 mb-1">Address</label>
                       <input type="text" defaultValue={shopAddress} className="w-full p-2 border border-gray-200 rounded-lg" />
                    </div>
                 </div>
                 <div className="space-y-4">
                    <div>
                       <label className="block text-sm font-bold text-gray-700 mb-1">Logo</label>
                       <div className="flex items-center gap-4">
                          <img src={shopLogo} alt="Logo" className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                          <button className="text-sm text-emerald-600 font-bold">Change</button>
                       </div>
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-700 mb-1">Cover Photo</label>
                       <div className="relative h-24 bg-gray-100 rounded-lg overflow-hidden">
                          <img src={shopCover} alt="Cover" className="w-full h-full object-cover" />
                       </div>
                       <button className="text-sm text-emerald-600 font-bold mt-2">Upload New Cover</button>
                    </div>
                 </div>
              </div>
              <div className="mt-8 pt-6 border-t border-gray-100">
                 <button className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-emerald-700">Save Changes</button>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;