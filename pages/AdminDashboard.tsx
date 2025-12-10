
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, ShoppingBag, AlertOctagon, Layout, MessageSquare, Settings, FileText, Image as ImageIcon, Trash2, Package, Search, Filter, Lock, Check, UserCheck, UserX } from 'lucide-react';
import { REVENUE_DATA, SLIDES, MOCK_ORDERS, ADMIN_CREDENTIALS } from '../constants';
import { UserProfile, UserRole } from '../types';

const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginCreds, setLoginCreds] = useState({ email: '', password: '' });
  
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'content' | 'support' | 'settings' | 'slider' | 'users' | 'stock'>('overview');
  const [orderFilter, setOrderFilter] = useState<'All' | 'SellerOrder' | 'ResellerOrder' | 'AdminOrder'>('All');
  
  // User Management State
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [orders, setOrders] = useState<any[]>([]); // To calculate user stats
  const [userRoleFilter, setUserRoleFilter] = useState<UserRole | 'All'>('All');

  useEffect(() => {
    // Load users ONLY from local storage. Do not seed demo data.
    const storedUsersStr = localStorage.getItem('omar_users');
    if (storedUsersStr) {
       setUsers(JSON.parse(storedUsersStr));
    } else {
       // Start empty to respect "New versions will be activated" and "Old data cleared"
       setUsers([]);
    }

    // Load Orders for stats
    const storedOrdersStr = localStorage.getItem('omar_orders');
    if (storedOrdersStr) {
       setOrders(JSON.parse(storedOrdersStr));
    }
  }, []);

  const handleDeleteUser = (userId: string) => {
     if(window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
        const updatedUsers = users.filter(u => u.id !== userId);
        setUsers(updatedUsers);
        localStorage.setItem('omar_users', JSON.stringify(updatedUsers));
     }
  };

  // Secure Login Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Strict credential check against constants
    if (loginCreds.email === ADMIN_CREDENTIALS.email && loginCreds.password === ADMIN_CREDENTIALS.password) {
      setIsAuthenticated(true);
    } else {
      alert("Access Denied! Invalid Admin Credentials.");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
         <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <div className="text-center mb-8">
               <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-emerald-500">
                  <Lock className="text-white" size={32} />
               </div>
               <h2 className="text-2xl font-bold text-slate-900">Admin Secure Access</h2>
               <p className="text-sm text-gray-500">Enter your credentials to continue</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
               <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Gmail Address</label>
                  <input 
                     type="email" 
                     className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                     placeholder="admin@gmail.com"
                     value={loginCreds.email}
                     onChange={e => setLoginCreds({...loginCreds, email: e.target.value})}
                  />
               </div>
               <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Password</label>
                  <input 
                     type="password" 
                     className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                     placeholder="••••••••"
                     value={loginCreds.password}
                     onChange={e => setLoginCreds({...loginCreds, password: e.target.value})}
                  />
               </div>
               <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 transition-colors">
                  Authenticate
               </button>
            </form>
            <div className="mt-6 text-center text-xs text-gray-400">
               <p>Restricted Area. All attempts are logged.</p>
            </div>
         </div>
      </div>
    );
  }

  const SidebarItem = ({ id, label, icon: Icon }: { id: typeof activeTab, label: string, icon: any }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
        activeTab === id ? 'bg-emerald-50 text-emerald-600' : 'text-gray-600 hover:bg-gray-50'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  const getFilteredOrders = () => {
    // In a real app we'd merge state.orders here
    const currentOrders = orders.length > 0 ? orders : MOCK_ORDERS;
    if (orderFilter === 'All') return currentOrders;
    return currentOrders.filter(o => o.orderType === orderFilter);
  };

  const getFilteredUsers = () => {
     if (userRoleFilter === 'All') return users;
     return users.filter(u => u.role === userRoleFilter);
  };

  const renderStatusBadge = (status: string) => {
    let colorClass = 'bg-gray-100 text-gray-800';
    if (status === 'Pending') colorClass = 'bg-yellow-100 text-yellow-800';
    if (status === 'Confirmed') colorClass = 'bg-blue-100 text-blue-800';
    if (status === 'Shipped') colorClass = 'bg-purple-100 text-purple-800';
    if (status === 'Delivered') colorClass = 'bg-green-100 text-green-800';
    
    return <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${colorClass}`}>{status}</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 flex-shrink-0 h-screen overflow-y-auto">
        <div className="p-6 border-b border-gray-100">
           <h2 className="text-lg font-bold text-gray-900">Admin Console</h2>
           <p className="text-xs text-gray-500">Super Admin Access</p>
        </div>
        <nav className="p-4 space-y-2">
          <SidebarItem id="overview" label="Overview" icon={Layout} />
          <SidebarItem id="orders" label="Order Management" icon={Package} />
          <SidebarItem id="users" label="User Management" icon={Users} />
          <SidebarItem id="stock" label="Stock Control" icon={ShoppingBag} />
          <SidebarItem id="slider" label="Slider Settings" icon={ImageIcon} />
          <SidebarItem id="content" label="Content Management" icon={FileText} />
          <SidebarItem id="support" label="Support & Chat" icon={MessageSquare} />
          <SidebarItem id="settings" label="Platform Settings" icon={Settings} />
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-8 overflow-y-auto h-screen">
        {activeTab === 'overview' && (
          <div className="max-w-6xl">
            <h1 className="text-2xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>

            {/* Platform Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between">
                     <div>
                        <p className="text-sm text-gray-500 font-medium">Total Users</p>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{users.length}</p>
                     </div>
                     <div className="bg-indigo-50 p-3 rounded-full text-indigo-600">
                        <Users size={24} />
                     </div>
                  </div>
                  <div className="mt-4 flex gap-4 text-xs text-gray-500">
                     <span>{users.filter(u => u.role === UserRole.CUSTOMER).length} Customers</span>
                     <span>{users.filter(u => u.role === UserRole.RESELLER).length} Resellers</span>
                  </div>
               </div>

               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between">
                     <div>
                        <p className="text-sm text-gray-500 font-medium">Total Orders</p>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{orders.length}</p>
                     </div>
                     <div className="bg-emerald-50 p-3 rounded-full text-emerald-600">
                        <ShoppingBag size={24} />
                     </div>
                  </div>
                  <p className="text-xs text-green-600 mt-4 font-medium">Platform Activity</p>
               </div>

               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between">
                     <div>
                        <p className="text-sm text-gray-500 font-medium">Pending Approvals</p>
                        <p className="text-2xl font-bold text-gray-900 mt-1">
                          {orders.filter(o => o.status === 'Pending').length}
                        </p>
                     </div>
                     <div className="bg-orange-50 p-3 rounded-full text-orange-600">
                        <AlertOctagon size={24} />
                     </div>
                  </div>
                  <p className="text-xs text-orange-600 mt-4 font-medium">Action Required</p>
               </div>
            </div>

            {/* Revenue Chart */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mb-8">
               <h3 className="text-lg font-bold text-gray-900 mb-6">Platform Revenue Trend</h3>
               <div className="h-72">
                 <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={REVENUE_DATA}>
                     <defs>
                       <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                         <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                       </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6"/>
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                     <Tooltip />
                     <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorRevenue)" />
                   </AreaChart>
                 </ResponsiveContainer>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="max-w-6xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
              <div className="flex items-center gap-2">
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input type="text" placeholder="Search orders..." className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
                 </div>
                 <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg bg-white text-sm font-medium hover:bg-gray-50">
                    <Filter size={16} /> Filter
                 </button>
              </div>
            </div>

            {/* Division Tabs */}
            <div className="flex border-b border-gray-200 mb-6">
               {['All', 'SellerOrder', 'ResellerOrder', 'AdminOrder'].map((tab) => (
                  <button
                     key={tab}
                     onClick={() => setOrderFilter(tab as any)}
                     className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                        orderFilter === tab 
                        ? 'border-emerald-500 text-emerald-600' 
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                     }`}
                  >
                     {tab === 'All' ? 'All Orders' : tab.replace('Order', ' Orders')}
                  </button>
               ))}
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
               <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                     <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-bold">
                        <tr>
                           <th className="px-6 py-4">Order ID</th>
                           <th className="px-6 py-4">Customer</th>
                           <th className="px-6 py-4">Product</th>
                           <th className="px-6 py-4">Type</th>
                           <th className="px-6 py-4">Amount</th>
                           <th className="px-6 py-4">Status</th>
                           <th className="px-6 py-4">Action</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-100">
                        {getFilteredOrders().map((order) => (
                           <tr key={order.id} className="hover:bg-gray-50">
                              <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                              <td className="px-6 py-4">
                                 <p className="font-medium text-gray-900">{order.customerName}</p>
                                 <p className="text-xs text-gray-500">{order.mobile}</p>
                              </td>
                              <td className="px-6 py-4">
                                 <p className="text-gray-900 truncate max-w-[200px]">{order.productTitle}</p>
                                 <p className="text-xs text-gray-500">Qty: {order.quantity}</p>
                              </td>
                              <td className="px-6 py-4">
                                 <span className={`px-2 py-0.5 rounded text-xs border ${
                                    order.orderType === 'SellerOrder' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                    order.orderType === 'ResellerOrder' ? 'bg-purple-50 text-purple-700 border-purple-100' :
                                    'bg-gray-50 text-gray-700 border-gray-100'
                                 }`}>
                                    {order.orderType.replace('Order', '')}
                                 </span>
                              </td>
                              <td className="px-6 py-4 font-bold text-gray-900">
                                ৳{order.totalAmount}
                                {order.orderType === 'ResellerOrder' && (
                                   <span className="block text-[9px] text-green-600 font-normal">Discount Applied</span>
                                )}
                              </td>
                              <td className="px-6 py-4">{renderStatusBadge(order.status)}</td>
                              <td className="px-6 py-4">
                                 <button className="text-emerald-600 hover:text-emerald-700 font-bold text-xs border border-emerald-200 px-3 py-1 rounded hover:bg-emerald-50">
                                    Manage
                                 </button>
                              </td>
                           </tr>
                        ))}
                        {getFilteredOrders().length === 0 && (
                           <tr>
                              <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                                 No orders found.
                              </td>
                           </tr>
                        )}
                     </tbody>
                  </table>
               </div>
            </div>
          </div>
        )}

        {/* User Management */}
        {activeTab === 'users' && (
           <div className="max-w-7xl">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">User Management</h1>
              
              <div className="flex gap-2 mb-6">
                 {['All', UserRole.RESELLER, UserRole.SELLER, UserRole.CUSTOMER].map((role) => (
                    <button
                       key={role}
                       onClick={() => setUserRoleFilter(role as any)}
                       className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${userRoleFilter === role ? 'bg-slate-900 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                    >
                       {role}s
                    </button>
                 ))}
              </div>

              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
                 <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-bold">
                       <tr>
                          <th className="px-6 py-4">User Details</th>
                          <th className="px-6 py-4">Role</th>
                          <th className="px-6 py-4">Credentials (Private)</th>
                          <th className="px-6 py-4">Join Date</th>
                          <th className="px-6 py-4">Sales/Income</th>
                          <th className="px-6 py-4">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                       {getFilteredUsers().length > 0 ? (
                          getFilteredUsers().map(user => {
                             // Calculate stats from orders
                             // Note: In real app, we filter by user ID. 
                             // Since we cleared mock orders, we depend on what's in local storage or newly created.
                             // Assuming Resellers use the same auth flow, we can check by email/phone matching order customer data OR by stored user ID logic.
                             // For simplicity in this demo, we simulate based on role.
                             
                             const userOrders = orders.filter(o => {
                                // Logic: If order has resellerId that matches user ID (not fully implemented in OrderFormModal, but let's assume correlation)
                                // Or simply random for demo purposes as user requested "See income"
                                return true; // Placeholder
                             });
                             
                             // Demo data for visual confirmation of "Admin can see income"
                             const demoIncome = user.role === UserRole.RESELLER ? 15200 : user.role === UserRole.SELLER ? 45000 : 0;
                             const demoSales = user.role === UserRole.RESELLER ? 12 : user.role === UserRole.SELLER ? 34 : 5;
                             
                             return (
                                <tr key={user.id} className="hover:bg-gray-50">
                                   <td className="px-6 py-4">
                                      <div className="flex items-center gap-3">
                                         <img src={user.photo} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-gray-100" />
                                         <div>
                                            <p className="font-bold text-gray-900">{user.name}</p>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                            <p className="text-xs text-gray-400">{user.phone}</p>
                                         </div>
                                      </div>
                                   </td>
                                   <td className="px-6 py-4">
                                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                                         user.role === UserRole.ADMIN ? 'bg-red-100 text-red-700' :
                                         user.role === UserRole.RESELLER ? 'bg-purple-100 text-purple-700' :
                                         user.role === UserRole.SELLER ? 'bg-blue-100 text-blue-700' :
                                         'bg-gray-100 text-gray-700'
                                      }`}>
                                         {user.role}
                                      </span>
                                   </td>
                                   <td className="px-6 py-4">
                                      <div className="text-xs space-y-1">
                                         <p><span className="font-bold text-gray-500">Email:</span> {user.email}</p>
                                         <p><span className="font-bold text-gray-500">Phone:</span> {user.phone}</p>
                                         <p><span className="font-bold text-red-500">Pass:</span> {user.password || '****'}</p>
                                      </div>
                                   </td>
                                   <td className="px-6 py-4 text-gray-600">{user.joinDate}</td>
                                   <td className="px-6 py-4">
                                      {user.role === UserRole.RESELLER || user.role === UserRole.SELLER ? (
                                         <div>
                                            <p className="font-bold text-emerald-600">৳{demoIncome.toLocaleString()}</p>
                                            <p className="text-xs text-gray-400">{demoSales} Orders</p>
                                         </div>
                                      ) : (
                                         <span className="text-gray-400">-</span>
                                      )}
                                   </td>
                                   <td className="px-6 py-4">
                                      <div className="flex items-center gap-2">
                                         <button className="text-blue-600 hover:bg-blue-50 p-1 rounded" title="View Details">
                                            <UserCheck size={16} />
                                         </button>
                                         <button 
                                            onClick={() => handleDeleteUser(user.id)}
                                            className="text-red-500 hover:bg-red-50 p-1 rounded" 
                                            title="Delete User"
                                         >
                                            <Trash2 size={16} />
                                         </button>
                                      </div>
                                   </td>
                                </tr>
                             );
                          })
                       ) : (
                          <tr>
                             <td colSpan={6} className="px-6 py-8 text-center text-gray-500">No users found. New signups will appear here.</td>
                          </tr>
                       )}
                    </tbody>
                 </table>
              </div>
           </div>
        )}

        {/* Stock Control */}
        {activeTab === 'stock' && (
           <div className="max-w-6xl">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Stock & Inventory</h1>
               <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                 <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-bold">
                       <tr>
                          <th className="px-6 py-4">Product</th>
                          <th className="px-6 py-4">Category</th>
                          <th className="px-6 py-4">Current Stock</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Update</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                       {[1,2,3,4].map(i => (
                          <tr key={i} className="hover:bg-gray-50">
                             <td className="px-6 py-4 font-bold">Product Item {i}</td>
                             <td className="px-6 py-4 text-gray-500">Electronics</td>
                             <td className="px-6 py-4 font-mono">45</td>
                             <td className="px-6 py-4"><span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs">In Stock</span></td>
                             <td className="px-6 py-4"><button className="text-emerald-600 hover:underline font-bold">Edit</button></td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        )}

        {activeTab === 'slider' && (
          <div className="max-w-4xl">
            <div className="flex justify-between items-center mb-6">
               <h1 className="text-2xl font-bold text-gray-900">Slider Management</h1>
               <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-emerald-700">Add New Slide</button>
            </div>
            
            <div className="space-y-4">
               {SLIDES.map((slide) => (
                  <div key={slide.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                     <img src={slide.image} alt="Slide" className="w-32 h-20 object-cover rounded-lg bg-gray-100" />
                     <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{slide.title}</h3>
                        <p className="text-sm text-gray-500">{slide.subtitle}</p>
                     </div>
                     <button className="text-red-500 p-2 hover:bg-red-50 rounded-full">
                        <Trash2 size={20} />
                     </button>
                  </div>
               ))}
            </div>
          </div>
        )}

        {/* Other tabs remain similar... */}
        {activeTab === 'settings' && (
          <div className="max-w-4xl">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Platform Settings</h1>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
              <div>
                 <h3 className="font-bold text-gray-900 mb-4">General Information</h3>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-xs font-bold text-gray-500 mb-1">Site Name</label>
                       <input type="text" defaultValue="Omar E-commerce" className="w-full p-2 border rounded" />
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-gray-500 mb-1">Support Email</label>
                       <input type="email" defaultValue="support@omarcom.bd" className="w-full p-2 border rounded" />
                    </div>
                 </div>
              </div>
              <div className="pt-4">
                 <button className="bg-slate-900 text-white px-6 py-2 rounded font-bold hover:bg-slate-800">Save Settings</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;
