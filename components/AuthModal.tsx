import React, { useState, useEffect } from 'react';
import { X, User, Mail, Phone, MapPin, Camera, Lock, Upload, CheckCircle, Globe } from 'lucide-react';
import { UserProfile, UserRole, AuthMode } from '../types';
import { ADMIN_CREDENTIALS } from '../constants';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: UserProfile) => void;
  initialMode?: AuthMode;
  restrictTo?: 'reseller' | 'seller' | 'user' | null;
}

const COUNTRY_CODES = [
  { code: '+880', label: 'Bangladesh (+880)' },
  { code: '+91', label: 'India (+91)' },
  { code: '+1', label: 'USA (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+971', label: 'UAE (+971)' },
];

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin, initialMode = 'login', restrictTo = null }) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  
  // Login State
  const [loginIdentifier, setLoginIdentifier] = useState(''); // Email or Phone
  const [loginPassword, setLoginPassword] = useState('');

  // Common Registration Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  
  // Reseller Specific
  const [countryCode, setCountryCode] = useState('+880');
  const [resellerExp, setResellerExp] = useState<boolean | null>(null);
  const [marketingExp, setMarketingExp] = useState<boolean | null>(null);
  
  // User Specific
  const [address, setAddress] = useState('');
  const [photo, setPhoto] = useState('https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=200');

  // Seller Specific
  const [shopLogo, setShopLogo] = useState<string | null>(null);
  const [hasSellerExperience, setHasSellerExperience] = useState<boolean | null>(null);
  const [isResellerInterested, setIsResellerInterested] = useState<boolean | null>(null);
  const [marketingKnowledge, setMarketingKnowledge] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'profile' | 'logo') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'profile') setPhoto(reader.result as string);
        if (type === 'logo') setShopLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const checkDuplicateUser = (checkEmail: string, checkPhone: string): boolean => {
    const storedUsersStr = localStorage.getItem('omar_users');
    if (!storedUsersStr) return false;
    
    const storedUsers: UserProfile[] = JSON.parse(storedUsersStr);
    return storedUsers.some(u => u.email === checkEmail || u.phone === checkPhone);
  };

  const setSession = (user: UserProfile) => {
    // 1. Set Persistent Session
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    // 2. Dispatch Storage Event for other components/tabs
    window.dispatchEvent(new Event('storage'));
    
    // 3. Callback
    onLogin(user);

    // 4. Redirect based on role
    if (user.role === UserRole.SELLER) {
       window.location.href = '/#/seller';
    } else if (user.role === UserRole.RESELLER) {
       window.location.href = '/#/reseller';
    } else if (user.role === UserRole.ADMIN) {
       window.location.href = '/#/admin';
    } else {
       window.location.href = '/#/user/dashboard';
    }
    
    // 5. Close Modal
    onClose();
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Check Admin Credentials
    if (loginIdentifier === ADMIN_CREDENTIALS.email && loginPassword === ADMIN_CREDENTIALS.password) {
      const adminUser: UserProfile = {
        id: 'admin-001',
        name: 'Super Admin',
        email: loginIdentifier,
        phone: '',
        photo: 'https://ui-avatars.com/api/?name=Admin',
        role: UserRole.ADMIN,
        joinDate: new Date().toLocaleDateString()
      };
      setSession(adminUser);
      return;
    }

    // 2. Check Stored Users (Persistent Login Check)
    const storedUsersStr = localStorage.getItem('omar_users');
    const storedUsers: UserProfile[] = storedUsersStr ? JSON.parse(storedUsersStr) : [];
    
    const user = storedUsers.find(u => 
      (u.email === loginIdentifier || u.phone === loginIdentifier) && u.password === loginPassword
    );

    if (user) {
      setSession(user);
    } else {
      alert("Invalid Credentials! Please check your Email/Phone and Password.");
    }
  };

  const handleUserSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !password || !phone) return;

    if (checkDuplicateUser(email, phone)) {
      alert("Account already exists with this Email or Phone number. Please Login.");
      return;
    }

    const newUser: UserProfile = {
      id: `u-${Date.now()}`,
      firstName,
      lastName,
      name: `${firstName} ${lastName}`,
      email,
      phone,
      address,
      photo,
      password,
      role: UserRole.CUSTOMER,
      joinDate: new Date().toLocaleDateString()
    };

    saveUser(newUser);
    setSession(newUser);
  };

  const handleResellerSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (!isConfirmed) {
      alert("Please confirm the agreement to proceed.");
      return;
    }

    if (checkDuplicateUser(email, phone)) {
      alert("Account already exists with this Email or Phone number. Please Login.");
      return;
    }

    const newReseller: UserProfile = {
      id: `r-${Date.now()}`,
      firstName,
      lastName,
      name: `${firstName} ${lastName}`,
      email,
      phone,
      countryCode,
      address,
      photo,
      password,
      role: UserRole.RESELLER,
      joinDate: new Date().toLocaleDateString(),
      resellerExp: resellerExp || false,
      marketingExp: marketingExp || false
    };

    saveUser(newReseller);
    setSession(newReseller);
  };

  const handleSellerSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (!shopLogo) {
      alert("Please upload a Shop Logo.");
      return;
    }
    if (!isConfirmed) {
      alert("Please confirm the terms to proceed.");
      return;
    }

    if (checkDuplicateUser(email, phone)) {
      alert("Account already exists with this Email or Phone number. Please Login.");
      return;
    }

    const newSeller: UserProfile = {
      id: `s-${Date.now()}`,
      firstName,
      lastName,
      name: `${firstName} ${lastName}`,
      shopName: `${firstName}'s Shop`,
      email,
      phone,
      photo: shopLogo,
      password,
      role: UserRole.SELLER,
      joinDate: new Date().toLocaleDateString()
    };

    // Also update separate seller data store if needed for specific seller listings
    const extendedSellerData = {
      ...newSeller,
      shopName: `${firstName}'s Shop`,
      hasSellerExperience,
      isResellerInterested,
      marketingKnowledge
    };
    const sellers = JSON.parse(localStorage.getItem('omar_sellers_data') || '[]');
    localStorage.setItem('omar_sellers_data', JSON.stringify([...sellers, extendedSellerData]));

    saveUser(newSeller);
    setSession(newSeller);
  };

  const saveUser = (user: UserProfile) => {
    // Persistent Storage in LocalStorage
    const storedUsersStr = localStorage.getItem('omar_users');
    const storedUsers: UserProfile[] = storedUsersStr ? JSON.parse(storedUsersStr) : [];
    localStorage.setItem('omar_users', JSON.stringify([...storedUsers, user]));
  };

  const resetForm = () => {
    setEmail(''); setPassword(''); setConfirmPassword(''); setPhone('');
    setFirstName(''); setLastName(''); setMarketingKnowledge(''); setAddress('');
    setIsConfirmed(false); setHasSellerExperience(null); setIsResellerInterested(null);
    setResellerExp(null); setMarketingExp(null);
    setLoginIdentifier(''); setLoginPassword('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative my-8">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-600 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Header Tabs - Strictly Isolate based on restriction */}
        <div className="flex border-b border-gray-100 overflow-x-auto no-scrollbar">
          {/* 1. Login Tab (Always visible, label adapts) */}
          <button 
            onClick={() => { setMode('login'); resetForm(); }}
            className={`flex-1 py-4 text-sm font-bold whitespace-nowrap px-4 transition-colors ${mode === 'login' ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            {restrictTo === 'reseller' ? 'Reseller Login' : restrictTo === 'seller' ? 'Seller Login' : 'Login'}
          </button>
          
          {/* 2. Reseller Join: Show ONLY if Reseller or No Restriction */}
          {(!restrictTo || restrictTo === 'reseller') && (
            <button 
                onClick={() => { setMode('signup-reseller'); resetForm(); }}
                className={`flex-1 py-4 text-sm font-bold whitespace-nowrap px-4 transition-colors ${mode === 'signup-reseller' ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50' : 'text-gray-500 hover:bg-gray-50'}`}
            >
                Reseller Join
            </button>
          )}

          {/* 3. Seller Join: Show ONLY if Seller or No Restriction */}
          {(!restrictTo || restrictTo === 'seller') && (
             <button 
                onClick={() => { setMode('signup-seller'); resetForm(); }}
                className={`flex-1 py-4 text-sm font-bold whitespace-nowrap px-4 transition-colors ${mode === 'signup-seller' ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50' : 'text-gray-500 hover:bg-gray-50'}`}
            >
                Seller Sign Up
            </button>
          )}

           {/* 4. User Join: Show ONLY if No Restriction (Generic) or restricted to User */}
           {(!restrictTo || restrictTo === 'user') && (
             <button 
                onClick={() => { setMode('signup-user'); resetForm(); }}
                className={`flex-1 py-4 text-sm font-bold whitespace-nowrap px-4 transition-colors ${mode === 'signup-user' ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50' : 'text-gray-500 hover:bg-gray-50'}`}
            >
                User Sign Up
            </button>
           )}
        </div>

        <div className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {mode === 'login' && (restrictTo === 'reseller' ? 'Reseller Login' : restrictTo === 'seller' ? 'Seller Login' : 'Welcome Back')}
              {mode === 'signup-user' && 'Create User Account'}
              {mode === 'signup-reseller' && 'Become a Reseller'}
              {mode === 'signup-seller' && 'Create Seller Account'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {mode === 'login' && 'Log in with Email or Phone'}
              {mode === 'signup-user' && 'Join thousands of happy shoppers'}
              {mode === 'signup-reseller' && 'Start earning from home today'}
              {mode === 'signup-seller' && 'Start your business journey'}
            </p>
          </div>

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
               <div>
                 <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email or Phone Number</label>
                 <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                      required 
                      type="text" 
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      value={loginIdentifier}
                      onChange={e => setLoginIdentifier(e.target.value)} 
                      placeholder="Enter Email or Phone"
                    />
                 </div>
               </div>
               <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Password</label>
                  <div className="relative">
                     <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                     <input 
                       required 
                       type="password" 
                       className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                       value={loginPassword}
                       onChange={e => setLoginPassword(e.target.value)}
                       placeholder="••••••••"
                     />
                  </div>
               </div>
               <button type="submit" className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">
                 {restrictTo === 'reseller' ? 'Login as Reseller' : restrictTo === 'seller' ? 'Login as Seller' : 'Secure Login'}
               </button>
            </form>
          )}

          {/* RESELLER SIGNUP FORM */}
          {mode === 'signup-reseller' && (
             <form onSubmit={handleResellerSignup} className="space-y-4 h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                {/* 1. Name */}
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">First Name</label>
                      <input required type="text" className="w-full p-2.5 bg-gray-50 border rounded-lg" value={firstName} onChange={e => setFirstName(e.target.value)} />
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Last Name</label>
                      <input required type="text" className="w-full p-2.5 bg-gray-50 border rounded-lg" value={lastName} onChange={e => setLastName(e.target.value)} />
                   </div>
                </div>

                {/* 2. Contact */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address</label>
                  <div className="relative">
                     <Mail size={16} className="absolute left-3 top-3 text-gray-400"/>
                     <input required type="email" className="w-full pl-10 p-2.5 bg-gray-50 border rounded-lg" value={email} onChange={e => setEmail(e.target.value)} />
                  </div>
                </div>

                <div>
                   <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mobile Number</label>
                   <div className="flex gap-2">
                      <div className="relative w-32">
                         <Globe size={16} className="absolute left-2 top-3 text-gray-400" />
                         <select 
                            className="w-full pl-8 p-2.5 bg-gray-50 border rounded-lg appearance-none text-sm"
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                         >
                            {COUNTRY_CODES.map(c => (
                               <option key={c.code} value={c.code}>{c.code}</option>
                            ))}
                         </select>
                      </div>
                      <input 
                        required 
                        type="tel" 
                        placeholder="1700000000" 
                        className="flex-1 p-2.5 bg-gray-50 border rounded-lg" 
                        value={phone} 
                        onChange={e => setPhone(e.target.value)} 
                      />
                   </div>
                </div>

                {/* 3. Address */}
                <div>
                   <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Total Address</label>
                   <div className="relative">
                      <MapPin size={16} className="absolute left-3 top-3 text-gray-400"/>
                      <textarea 
                        required 
                        rows={2}
                        placeholder="Full Address (House, Road, Area, City)"
                        className="w-full pl-10 p-2.5 bg-gray-50 border rounded-lg" 
                        value={address} 
                        onChange={e => setAddress(e.target.value)} 
                      />
                   </div>
                </div>

                {/* 4. Password */}
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Password</label>
                      <input required type="password" className="w-full p-2.5 bg-gray-50 border rounded-lg" value={password} onChange={e => setPassword(e.target.value)} />
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Confirm Password</label>
                      <input required type="password" className="w-full p-2.5 bg-gray-50 border rounded-lg" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                   </div>
                </div>

                {/* 5. Bengali Questions */}
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 space-y-4">
                   <div>
                      <p className="text-sm font-medium text-gray-800 mb-2">Have you ever been a reseller? / আপনি কি আগে রিসেলার ছিলেন?</p>
                      <div className="flex gap-4">
                         <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="radio" name="resellerExp" className="text-emerald-600 accent-emerald-600" checked={resellerExp === true} onChange={() => setResellerExp(true)} /> Yes / হ্যাঁ
                         </label>
                         <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="radio" name="resellerExp" className="text-emerald-600 accent-emerald-600" checked={resellerExp === false} onChange={() => setResellerExp(false)} /> No / না
                         </label>
                      </div>
                   </div>

                   <div>
                      <p className="text-sm font-medium text-gray-800 mb-2">Do you have knowledge about online marketing? / অনলাইন মার্কেটিং সম্পর্কে ধারণা আছে?</p>
                      <div className="flex gap-4">
                         <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="radio" name="marketingExp" className="text-emerald-600 accent-emerald-600" checked={marketingExp === true} onChange={() => setMarketingExp(true)} /> Yes / হ্যাঁ
                         </label>
                         <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="radio" name="marketingExp" className="text-emerald-600 accent-emerald-600" checked={marketingExp === false} onChange={() => setMarketingExp(false)} /> No / না
                         </label>
                      </div>
                   </div>
                </div>

                {/* 6. Agreement */}
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                   <input 
                     type="checkbox" 
                     id="confirmReseller" 
                     checked={isConfirmed} 
                     onChange={(e) => setIsConfirmed(e.target.checked)}
                     className="w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 accent-emerald-600" 
                   />
                   <label htmlFor="confirmReseller" className="text-xs text-gray-700 cursor-pointer select-none">
                      Do you want to work as a reseller? / আপনি কি আমাদের সাথে রিসেলার হিসেবে কাজ করতে চান?
                   </label>
                </div>

                <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 shadow-md">
                   Join as Reseller
                </button>
                <div className="text-center mt-3">
                   <button type="button" onClick={() => { setMode('login'); resetForm(); }} className="text-sm text-emerald-600 font-bold hover:underline">
                      Already a Reseller? Login
                   </button>
                </div>
             </form>
          )}

          {/* USER SIGNUP FORM */}
          {mode === 'signup-user' && (
            <form onSubmit={handleUserSignup} className="space-y-4 h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <img src={photo} alt="Profile" className="w-20 h-20 rounded-full object-cover border-4 border-emerald-50" />
                  <label className="absolute bottom-0 right-0 bg-emerald-600 text-white p-1.5 rounded-full cursor-pointer hover:bg-emerald-700">
                    <Camera size={14} />
                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handlePhotoUpload(e, 'profile')} />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">First Name</label>
                  <input required type="text" className="w-full p-2.5 bg-gray-50 border rounded-lg" value={firstName} onChange={e => setFirstName(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Last Name</label>
                  <input required type="text" className="w-full p-2.5 bg-gray-50 border rounded-lg" value={lastName} onChange={e => setLastName(e.target.value)} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email</label>
                <div className="relative">
                   <Mail size={16} className="absolute left-3 top-3 text-gray-400"/>
                   <input required type="email" className="w-full pl-10 p-2.5 bg-gray-50 border rounded-lg" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone</label>
                <div className="relative">
                   <Phone size={16} className="absolute left-3 top-3 text-gray-400"/>
                   <input required type="tel" className="w-full pl-10 p-2.5 bg-gray-50 border rounded-lg" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
              </div>

              <div>
                 <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Password</label>
                 <div className="relative">
                    <Lock size={16} className="absolute left-3 top-3 text-gray-400"/>
                    <input required type="password" className="w-full pl-10 p-2.5 bg-gray-50 border rounded-lg" value={password} onChange={e => setPassword(e.target.value)} />
                 </div>
              </div>
              
              <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 mt-4">
                Sign Up
              </button>
            </form>
          )}

          {/* SELLER SIGNUP FORM */}
          {mode === 'signup-seller' && (
             <form onSubmit={handleSellerSignup} className="space-y-4 h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                {/* 1. Name Info */}
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name</label>
                      <input 
                         required 
                         type="text" 
                         className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500" 
                         value={firstName} 
                         onChange={e => setFirstName(e.target.value)} 
                         placeholder="First Name"
                      />
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Last Name</label>
                      <input 
                         required 
                         type="text" 
                         className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500" 
                         value={lastName} 
                         onChange={e => setLastName(e.target.value)} 
                         placeholder="Last Name"
                      />
                   </div>
                </div>

                {/* 2. Shop Logo */}
                <div>
                   <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Shop Logo (Upload)</label>
                   <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center hover:bg-gray-50 transition-colors relative cursor-pointer">
                      <input type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={(e) => handlePhotoUpload(e, 'logo')} />
                      {shopLogo ? (
                         <div className="flex items-center justify-center gap-2">
                            <img src={shopLogo} alt="Logo" className="w-10 h-10 object-cover rounded-full" />
                            <span className="text-sm text-green-600 font-bold">Logo Uploaded</span>
                         </div>
                      ) : (
                         <div className="flex flex-col items-center text-gray-400">
                            <Upload size={20} />
                            <span className="text-xs mt-1">Tap to upload logo</span>
                         </div>
                      )}
                   </div>
                </div>

                {/* 3. Contact Info */}
                <div>
                   <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address</label>
                   <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3 text-gray-400"/>
                      <input required type="email" className="w-full pl-10 p-2.5 bg-gray-50 border rounded-lg" value={email} onChange={e => setEmail(e.target.value)} />
                   </div>
                </div>

                <div>
                   <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone Number</label>
                   <div className="relative">
                      <Phone size={16} className="absolute left-3 top-3 text-gray-400"/>
                      <input required type="tel" className="w-full pl-10 p-2.5 bg-gray-50 border rounded-lg" value={phone} onChange={e => setPhone(e.target.value)} />
                   </div>
                </div>

                {/* 4. Password */}
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Password</label>
                      <input required type="password" className="w-full p-2.5 bg-gray-50 border rounded-lg" value={password} onChange={e => setPassword(e.target.value)} />
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Confirm Password</label>
                      <input required type="password" className="w-full p-2.5 bg-gray-50 border rounded-lg" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                   </div>
                </div>

                {/* 5. Questionnaire */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-4">
                   <div>
                      <p className="text-sm font-medium text-gray-800 mb-2">Have you ever been a seller before?</p>
                      <div className="flex gap-4">
                         <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="radio" name="sellerExp" className="text-emerald-600" checked={hasSellerExperience === true} onChange={() => setHasSellerExperience(true)} /> Yes
                         </label>
                         <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="radio" name="sellerExp" className="text-emerald-600" checked={hasSellerExperience === false} onChange={() => setHasSellerExperience(false)} /> No
                         </label>
                      </div>
                   </div>

                   <div>
                      <p className="text-sm font-medium text-gray-800 mb-2">Are you interested in becoming a reseller?</p>
                      <div className="flex gap-4">
                         <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="radio" name="resellerInt" className="text-emerald-600" checked={isResellerInterested === true} onChange={() => setIsResellerInterested(true)} /> Yes
                         </label>
                         <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="radio" name="resellerInt" className="text-emerald-600" checked={isResellerInterested === false} onChange={() => setIsResellerInterested(false)} /> No
                         </label>
                      </div>
                   </div>

                   <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">What do you know about online marketing?</label>
                      <textarea 
                        className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500" 
                        rows={2} 
                        placeholder="Short answer..."
                        value={marketingKnowledge}
                        onChange={(e) => setMarketingKnowledge(e.target.value)}
                      ></textarea>
                   </div>
                </div>

                {/* 6. Confirmation */}
                <div className="flex items-center gap-2 p-2 bg-emerald-50 rounded-lg border border-emerald-100">
                   <input 
                     type="checkbox" 
                     id="confirmTerms" 
                     checked={isConfirmed} 
                     onChange={(e) => setIsConfirmed(e.target.checked)}
                     className="w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" 
                   />
                   <label htmlFor="confirmTerms" className="text-sm font-medium text-gray-700 cursor-pointer select-none">Confirm (Yes)</label>
                </div>

                <div className="pt-2">
                   <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 shadow-md">
                      Sign Up
                   </button>
                   <div className="text-center mt-3">
                      <button type="button" onClick={() => { setMode('login'); resetForm(); }} className="text-sm text-emerald-600 font-bold hover:underline">
                         Already have an account? Login
                      </button>
                   </div>
                </div>
             </form>
          )}

        </div>
      </div>
    </div>
  );
};

export default AuthModal;