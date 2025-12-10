import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, User, Store, LogOut, LayoutDashboard, ShoppingBag } from 'lucide-react';
import SearchPanel from './SearchPanel';
import AuthModal from './AuthModal';
import { UserProfile } from '../types';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const location = useLocation();

  const checkUserSession = () => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    // Initial check
    checkUserSession();

    // Listen for storage events (other tabs/windows)
    window.addEventListener('storage', checkUserSession);
    
    // Listen for custom dispatch (within same window)
    // Note: 'storage' event usually doesn't trigger on same window in some browsers, 
    // so we might rely on the modal calling setSession which reloads page for simple fix,
    // but checkUserSession on mount handles that reload.

    return () => window.removeEventListener('storage', checkUserSession);
  }, []);

  const handleLogin = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    window.dispatchEvent(new Event('storage'));
    window.location.href = '/';
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (path: string) => location.pathname === path ? 'text-emerald-600 font-semibold' : 'text-gray-600 hover:text-emerald-500';

  return (
    <>
      <nav className="bg-white border-b sticky top-0 z-40 shadow-sm backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-6">
              <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
                <div className="bg-slate-900 text-white p-1.5 rounded-lg group-hover:bg-emerald-600 transition-colors">
                  <Store size={24} />
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-900">Omar<span className="text-emerald-600">Com</span></span>
              </Link>

              {/* Desktop Nav Links */}
              <div className="hidden md:flex items-center space-x-6">
                <Link to="/shop" className={`flex items-center gap-1 ${isActive('/shop')}`}>
                  <ShoppingBag size={18} />
                  <span>Shop</span>
                </Link>
              </div>
            </div>

            {/* Search Trigger (Desktop) */}
            <div className="hidden md:flex flex-1 items-center justify-center px-8">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="w-full max-w-md flex items-center gap-3 px-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-gray-400 hover:border-emerald-300 hover:bg-white transition-all text-sm text-left"
              >
                <Search className="h-4 w-4" />
                <span>Search for products, brands and more...</span>
              </button>
            </div>

            <div className="hidden md:flex items-center space-x-6">
               <div className="flex items-center gap-4 text-sm font-medium border-r border-gray-200 pr-6">
                  <Link to="/seller" className={`${isActive('/seller')} hover:text-emerald-600`}>Seller</Link>
                  <Link to="/reseller" className={`${isActive('/reseller')} hover:text-emerald-600`}>Reseller</Link>
                  <Link to="/admin" className={`${isActive('/admin')} hover:text-emerald-600`}>Admin</Link>
               </div>

              <div className="flex items-center gap-4">
                <button className="text-gray-600 hover:text-emerald-600 relative">
                  <ShoppingCart className="h-6 w-6" />
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">2</span>
                </button>
                
                {user ? (
                   <div className="relative group">
                      <button className="flex items-center gap-2 text-slate-700 hover:text-emerald-600 font-medium">
                         <img src={user.photo} alt="Profile" className="w-8 h-8 rounded-full object-cover border border-gray-200" />
                      </button>
                      {/* Dropdown */}
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 hidden group-hover:block">
                         <div className="px-4 py-3 border-b border-gray-100">
                            <p className="text-sm font-bold text-gray-900">{user.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user.email}</p>
                         </div>
                         <Link to="/user/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-emerald-600 flex items-center gap-2">
                            <LayoutDashboard size={16} /> Dashboard
                         </Link>
                         <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                            <LogOut size={16} /> Logout
                         </button>
                      </div>
                   </div>
                ) : (
                   <button 
                     onClick={() => setIsAuthOpen(true)}
                     className="flex items-center gap-2 text-slate-700 hover:text-emerald-600 font-medium"
                   >
                     <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
                       <User size={18} />
                     </div>
                     <span className="text-sm">Login</span>
                   </button>
                )}
              </div>
            </div>

            <div className="flex items-center md:hidden gap-4">
              <button onClick={() => setIsSearchOpen(true)} className="text-gray-600 hover:text-emerald-600">
                <Search className="h-6 w-6" />
              </button>
              <button onClick={toggleMenu} className="text-gray-600 hover:text-emerald-600">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-emerald-50">Home</Link>
              <Link to="/shop" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-emerald-50">Shop</Link>
              <div className="border-t border-gray-100 my-2 pt-2">
                 <Link to="/seller" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-emerald-600">Seller Panel</Link>
                 <Link to="/reseller" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-emerald-600">Reseller Zone</Link>
                 <Link to="/admin" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-emerald-600">Admin Dashboard</Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      <SearchPanel isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onLogin={handleLogin} />
    </>
  );
};

export default Navbar;