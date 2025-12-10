import React, { useEffect, useState } from 'react';
import { UserProfile, Order } from '../types';
import { Package, User, MapPin, Phone, Mail, Clock, ShoppingBag } from 'lucide-react';

const UserDashboard: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Load user and orders from local storage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const storedOrders = localStorage.getItem('omar_orders');
    if (storedOrders) {
       // Filter orders for this user if needed, for now getting all simulation
       const allOrders = JSON.parse(storedOrders) as Order[];
       // In a real app, filtering would happen on backend. 
       // Here we assume local storage 'omar_orders' contains this user's sessions orders.
       setOrders(allOrders.reverse());
    }
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Please log in to view your dashboard.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header Profile Section */}
      <div className="bg-slate-900 text-white pt-12 pb-24">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
               <img 
                 src={user.photo} 
                 alt={user.name} 
                 className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white/20 object-cover"
               />
               <div className="text-center md:text-left">
                  <h1 className="text-3xl font-bold">{user.name}</h1>
                  <p className="text-emerald-400 font-medium mt-1">Member since {user.joinDate}</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4 text-sm text-slate-300">
                     <span className="flex items-center gap-1"><Mail size={14}/> {user.email}</span>
                     {user.phone && <span className="flex items-center gap-1"><Phone size={14}/> {user.phone}</span>}
                     {user.address && <span className="flex items-center gap-1"><MapPin size={14}/> {user.address}</span>}
                  </div>
               </div>
            </div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
         {/* Stats */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-lg shadow-slate-900/5 border border-gray-100">
               <div className="flex items-center gap-4">
                  <div className="bg-emerald-100 p-3 rounded-full text-emerald-600">
                     <ShoppingBag size={24} />
                  </div>
                  <div>
                     <p className="text-sm text-gray-500">Total Orders</p>
                     <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
                  </div>
               </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg shadow-slate-900/5 border border-gray-100">
               <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                     <Package size={24} />
                  </div>
                  <div>
                     <p className="text-sm text-gray-500">Products Purchased</p>
                     <p className="text-2xl font-bold text-gray-900">
                        {orders.reduce((acc, order) => acc + order.quantity, 0)}
                     </p>
                  </div>
               </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg shadow-slate-900/5 border border-gray-100">
               <div className="flex items-center gap-4">
                  <div className="bg-purple-100 p-3 rounded-full text-purple-600">
                     <Clock size={24} />
                  </div>
                  <div>
                     <p className="text-sm text-gray-500">Recent Activity</p>
                     <p className="text-lg font-bold text-gray-900">
                        {orders.length > 0 ? 'Active' : 'No activity'}
                     </p>
                  </div>
               </div>
            </div>
         </div>

         {/* Order History */}
         <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50">
               <h2 className="text-xl font-bold text-gray-900">Order History</h2>
            </div>
            
            <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-bold">
                     <tr>
                        <th className="px-6 py-4">Order Details</th>
                        <th className="px-6 py-4">Quantity</th>
                        <th className="px-6 py-4">Location (Bangla)</th>
                        <th className="px-6 py-4">Date & Time</th>
                        <th className="px-6 py-4">Total</th>
                        <th className="px-6 py-4">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                     {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                 {order.productImage && (
                                    <img src={order.productImage} alt="Prod" className="w-10 h-10 rounded object-cover border" />
                                 )}
                                 <div>
                                    <p className="font-bold text-gray-900">{order.productTitle}</p>
                                    <p className="text-xs text-gray-500">ID: {order.id}</p>
                                 </div>
                              </div>
                           </td>
                           <td className="px-6 py-4 font-medium">{order.quantity}</td>
                           <td className="px-6 py-4">
                              <div className="space-y-1">
                                 <p><span className="text-xs text-gray-400">জেলা:</span> {order.district}</p>
                                 <p><span className="text-xs text-gray-400">উপজেলা:</span> {order.upazila}</p>
                                 <p><span className="text-xs text-gray-400">থানা:</span> {order.policeStation}</p>
                              </div>
                           </td>
                           <td className="px-6 py-4 text-gray-600">{order.date}</td>
                           <td className="px-6 py-4 font-bold text-emerald-600">৳{order.totalAmount}</td>
                           <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                 order.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                                 order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                 'bg-gray-100 text-gray-700'
                              }`}>
                                 {order.status}
                              </span>
                           </td>
                        </tr>
                     ))}
                     {orders.length === 0 && (
                        <tr>
                           <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                              No orders found. Start shopping to see your history here!
                           </td>
                        </tr>
                     )}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
    </div>
  );
};

export default UserDashboard;