import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
               <span className="font-bold text-2xl tracking-tight text-white">Omar<span className="text-emerald-400">Com</span></span>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Born in Bangladesh, for Bangladesh. We empower entrepreneurs to shop, sell, and resell with confidence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-emerald-400"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-emerald-400"><Instagram size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-emerald-400"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-emerald-400">Platform</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Become a Seller</a></li>
              <li><a href="#" className="hover:text-white">Become a Reseller</a></li>
              <li><a href="#" className="hover:text-white">Success Stories</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-emerald-400">Support</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Refund Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-emerald-400">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2"><MapPin size={16} /> Dhaka, Bangladesh</li>
              <li className="flex items-center gap-2"><Phone size={16} /> +880 1700 000000</li>
              <li className="flex items-center gap-2"><Mail size={16} /> support@omarcom.bd</li>
            </ul>
            <div className="mt-4 flex gap-2">
               {/* Mock Payment Icons */}
               <div className="w-10 h-6 bg-pink-600 rounded flex items-center justify-center text-[8px] font-bold">bKash</div>
               <div className="w-10 h-6 bg-orange-600 rounded flex items-center justify-center text-[8px] font-bold">Nagad</div>
               <div className="w-10 h-6 bg-purple-600 rounded flex items-center justify-center text-[8px] font-bold">Rocket</div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Omar E-Commerce Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;