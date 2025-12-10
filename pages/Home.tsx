import React, { useState, useEffect } from 'react';
import { ArrowRight, Truck, ShieldCheck, Zap, ChevronDown, ChevronUp, Bell } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS, UPCOMING_PRODUCTS } from '../constants';
import { Link } from 'react-router-dom';
import { UserRole } from '../types';

const Home: React.FC = () => {
  const [showUpcoming, setShowUpcoming] = useState(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);

  useEffect(() => {
     const storedUser = localStorage.getItem('currentUser');
     if (storedUser) {
        const user = JSON.parse(storedUser);
        setUserRole(user.role);
     }
  }, []);

  const productMode = userRole === UserRole.RESELLER ? 'reseller' : 'customer';

  return (
    <div className="bg-gray-50 pb-16">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0">
           <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" alt="Background" className="w-full h-full object-cover opacity-20" />
           <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="md:w-2/3 lg:w-1/2">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Empowering <br/>
              <span className="text-emerald-400">Bangladesh.</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-lg">
              The ultimate ecosystem for shoppers, sellers, and resellers. Quality products, trusted service, and limitless opportunity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/shop" className="bg-emerald-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2">
                Start Shopping <ArrowRight size={18} />
              </Link>
              {!userRole && (
                 <Link to="/reseller" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-3.5 rounded-lg font-semibold hover:bg-white/20 transition-all flex items-center justify-center">
                   Join as Reseller
                 </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="flex items-center justify-center gap-3 p-2">
              <Truck size={24} className="text-emerald-600" />
              <div className="text-left">
                <h3 className="font-bold text-gray-900 text-sm">Nationwide Delivery</h3>
                <p className="text-xs text-gray-500">64 Districts Coverage</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-2">
              <ShieldCheck size={24} className="text-emerald-600" />
              <div className="text-left">
                <h3 className="font-bold text-gray-900 text-sm">100% Authentic</h3>
                <p className="text-xs text-gray-500">Verified Sellers Only</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-2">
              <Zap size={24} className="text-emerald-600" />
              <div className="text-left">
                <h3 className="font-bold text-gray-900 text-sm">Reseller Income</h3>
                <p className="text-xs text-gray-500">Earn from Home</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <Link to="/shop" className="text-emerald-600 text-sm font-semibold hover:text-emerald-700 flex items-center gap-1">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
          {MOCK_PRODUCTS.slice(0, 5).map(product => (
            <ProductCard key={product.id} product={product} mode={productMode} />
          ))}
        </div>
      </section>

      {/* Future Products Section (Expandable) */}
      <section className="bg-slate-900 text-white py-4 my-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => setShowUpcoming(!showUpcoming)}
          >
            <div className="flex items-center gap-3">
              <span className="bg-emerald-500 text-xs font-bold px-2 py-1 rounded">COMING SOON</span>
              <h2 className="text-lg font-bold">Future Launches</h2>
            </div>
            {showUpcoming ? <ChevronUp /> : <ChevronDown />}
          </div>
          
          {showUpcoming && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
              {UPCOMING_PRODUCTS.map(product => (
                <div key={product.id} className="bg-slate-800 rounded-xl p-4 flex gap-4 items-center">
                   <img src={product.image} alt={product.title} className="w-24 h-24 object-cover rounded-lg bg-slate-700" />
                   <div>
                      <h3 className="font-bold text-lg">{product.title}</h3>
                      <p className="text-slate-400 text-sm mb-3">Launching: {product.launchDate}</p>
                      <button className="text-xs border border-emerald-500 text-emerald-400 px-3 py-1.5 rounded hover:bg-emerald-500 hover:text-white transition-colors flex items-center gap-2">
                        <Bell size={12} /> Notify Me
                      </button>
                   </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Reseller Banner - Hide if already a reseller */}
      {userRole !== UserRole.RESELLER && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-600 rounded-2xl p-6 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center">
            <div className="relative z-10 md:w-1/2 text-center md:text-left mb-6 md:mb-0">
              <span className="text-emerald-200 text-sm font-bold tracking-widest uppercase mb-2 block">Zero Investment</span>
              <h2 className="text-3xl font-bold text-white mb-4">Start Your Online Business Today</h2>
              <p className="text-emerald-100 mb-6">Join thousands of resellers earning monthly with Omar Commerce.</p>
              <Link to="/reseller" className="bg-white text-emerald-800 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 inline-block shadow-lg">
                Join Reseller Program
              </Link>
            </div>
            <div className="md:w-1/2 flex justify-center z-10">
                <div className="grid grid-cols-2 gap-3 opacity-90">
                  <div className="bg-white/10 backdrop-blur p-4 rounded-xl border border-white/20">
                      <h4 className="text-2xl font-bold text-white">৳15k+</h4>
                      <p className="text-emerald-100 text-xs">Avg. Monthly Earnings</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur p-4 rounded-xl border border-white/20">
                      <h4 className="text-2xl font-bold text-white">4k+</h4>
                      <p className="text-emerald-100 text-xs">Active Resellers</p>
                  </div>
                </div>
            </div>
          </div>
        </section>
      )}

      {/* More Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Trending Now</h2>
         </div>
         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
          {MOCK_PRODUCTS.slice(2, 6).map(product => (
            <ProductCard key={product.id} product={product} mode={productMode} />
          ))}
          {MOCK_PRODUCTS.slice(0, 3).map(product => (
            <ProductCard key={`${product.id}-trend`} product={product} mode={productMode} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;