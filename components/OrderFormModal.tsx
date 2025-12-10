import React, { useState, useEffect } from 'react';
import { X, CheckCircle, CreditCard, Banknote, Landmark, Smartphone, AlertCircle } from 'lucide-react';
import { Product, Order } from '../types';
import { DISTRICTS, THANAS, PAYMENT_INFO } from '../constants';

interface OrderFormModalProps {
  product: Product;
  quantity: number;
  isOpen: boolean;
  onClose: () => void;
  customUnitPrice?: number; // Optional prop to override product price (e.g., for resellers)
}

const OrderFormModal: React.FC<OrderFormModalProps> = ({ product, quantity, isOpen, onClose, customUnitPrice }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    address: '',
    district: '',
    upazila: '',
    policeStation: '',
    quantity: quantity,
    notes: '',
    deliveryNotes: '',
    paymentMethod: 'COD' as any
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  // Determine effective price
  const effectivePrice = customUnitPrice !== undefined ? customUnitPrice : product.price;

  // Sync prop quantity with state
  useEffect(() => {
    setFormData(prev => ({ ...prev, quantity: quantity }));
  }, [quantity]);

  // Auto-load user data if logged in
  useEffect(() => {
    if (isOpen) {
       const storedUser = localStorage.getItem('currentUser');
       if (storedUser) {
          const user = JSON.parse(storedUser);
          setFormData(prev => ({
             ...prev,
             fullName: user.name || '',
             mobile: user.phone || '',
             address: user.address || ''
          }));
       }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create Order Object
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      customerName: formData.fullName,
      mobile: formData.mobile,
      location: formData.address,
      district: formData.district,
      upazila: formData.upazila,
      policeStation: formData.policeStation,
      productTitle: product.title,
      productId: product.id,
      quantity: formData.quantity,
      category: product.category,
      totalAmount: (effectivePrice * formData.quantity) + 100, // + Delivery
      status: 'Pending',
      date: new Date().toLocaleString(),
      orderType: customUnitPrice ? 'ResellerOrder' : 'CustomerOrder',
      paymentMethod: formData.paymentMethod,
      notes: formData.notes,
      productImage: product.image,
      resellerId: customUnitPrice ? 'current-reseller-id' : undefined // Would come from auth context
    };

    // Auto-Save: Persist to Local Storage
    const existingOrders = JSON.parse(localStorage.getItem('omar_orders') || '[]');
    localStorage.setItem('omar_orders', JSON.stringify([...existingOrders, newOrder]));

    setTimeout(() => {
      setOrderPlaced(true);
    }, 1000);
  };

  if (orderPlaced) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-500 mb-6">Your order has been placed and saved to your dashboard.</p>
          <button 
            onClick={onClose}
            className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const renderPaymentDetails = () => {
    switch (formData.paymentMethod) {
      case 'bKash':
        return (
          <div className="mt-4 p-4 bg-pink-50 border border-pink-100 rounded-lg">
            <p className="text-sm font-bold text-pink-700 mb-1">bKash {PAYMENT_INFO.bKash.type}</p>
            <p className="text-lg font-mono text-pink-800 mb-2">{PAYMENT_INFO.bKash.number}</p>
            <p className="text-xs text-pink-600 mb-3">Send money to this number and enter Transaction ID below.</p>
            <input type="text" placeholder="Transaction ID (e.g. 8JHS...)" className="w-full p-2 border border-pink-200 rounded text-sm focus:outline-none focus:border-pink-500" />
          </div>
        );
      case 'Nagad':
        return (
          <div className="mt-4 p-4 bg-orange-50 border border-orange-100 rounded-lg">
            <p className="text-sm font-bold text-orange-700 mb-1">Nagad {PAYMENT_INFO.Nagad.type}</p>
            <p className="text-lg font-mono text-orange-800 mb-2">{PAYMENT_INFO.Nagad.number}</p>
             <p className="text-xs text-orange-600 mb-3">Send money to this number and enter Transaction ID below.</p>
            <input type="text" placeholder="Transaction ID" className="w-full p-2 border border-orange-200 rounded text-sm focus:outline-none focus:border-orange-500" />
          </div>
        );
      case 'Rocket':
        return (
          <div className="mt-4 p-4 bg-purple-50 border border-purple-100 rounded-lg">
            <p className="text-sm font-bold text-purple-700 mb-1">Rocket {PAYMENT_INFO.Rocket.type}</p>
            <p className="text-lg font-mono text-purple-800 mb-2">{PAYMENT_INFO.Rocket.number}</p>
            <input type="text" placeholder="Transaction ID" className="w-full p-2 border border-purple-200 rounded text-sm focus:outline-none focus:border-purple-500" />
          </div>
        );
      case 'Bank':
        return (
          <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700">
            <p className="font-bold">{PAYMENT_INFO.Bank.name}</p>
            <p>A/C Name: {PAYMENT_INFO.Bank.accountName}</p>
            <p className="font-mono mb-2">A/C No: {PAYMENT_INFO.Bank.accountNumber}</p>
            <input type="text" placeholder="Deposit Slip / Reference No" className="w-full p-2 border border-gray-300 rounded text-sm mt-2 focus:outline-none focus:border-gray-500" />
          </div>
        );
      default:
        return (
            <div className="mt-4 p-3 bg-emerald-50 border border-emerald-100 rounded-lg flex items-start gap-2 text-sm text-emerald-800">
                <AlertCircle size={16} className="mt-0.5" />
                <p>Pay comfortably in cash when you receive the product at your doorstep.</p>
            </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-start overflow-y-auto bg-black/60 backdrop-blur-sm py-8 px-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-gray-100 rounded-full hover:bg-red-50 hover:text-red-500 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Left: Product Summary */}
        <div className="w-full md:w-1/3 bg-gray-50 p-6 md:p-8 border-r border-gray-100">
           <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">Order Summary</h3>
           <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
              <img src={product.image} alt={product.title} className="w-full h-40 object-cover rounded-lg mb-4" />
              <h4 className="font-bold text-gray-800 text-sm mb-1">{product.title}</h4>
              <p className="text-xs text-gray-500 mb-2">{product.category}</p>
              <div className="flex justify-between items-center">
                 <div>
                    {customUnitPrice ? (
                        <>
                            <span className="block text-[10px] text-gray-400 line-through">৳{product.price}</span>
                            <span className="font-bold text-emerald-600">৳{effectivePrice}</span>
                            <span className="text-[10px] text-emerald-600 ml-1 font-medium bg-emerald-50 px-1 rounded">Reseller Rate</span>
                        </>
                    ) : (
                        <span className="font-bold text-emerald-600">৳{effectivePrice}</span>
                    )}
                 </div>
                 <span className="text-xs text-gray-500">x {formData.quantity}</span>
              </div>
           </div>

           <div className="space-y-3 text-sm border-t border-gray-200 pt-4">
              <div className="flex justify-between text-gray-600">
                 <span>Subtotal</span>
                 <span>৳{effectivePrice * formData.quantity}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                 <span>Delivery Fee</span>
                 <span>৳100</span>
              </div>
              <div className="flex justify-between font-bold text-lg text-gray-900 pt-2 border-t border-gray-200">
                 <span>Total</span>
                 <span>৳{(effectivePrice * formData.quantity) + 100}</span>
              </div>
           </div>
        </div>

        {/* Right: Checkout Form */}
        <div className="w-full md:w-2/3 p-6 md:p-8">
           <h2 className="text-2xl font-bold text-gray-900 mb-6">Checkout Details</h2>
           <form onSubmit={handleSubmit} className="space-y-6">
              {/* Customer Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                      value={formData.fullName}
                      onChange={e => setFormData({...formData, fullName: e.target.value})}
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mobile Number</label>
                    <input 
                      required 
                      type="tel" 
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      value={formData.mobile}
                      onChange={e => setFormData({...formData, mobile: e.target.value})}
                    />
                 </div>
              </div>

              {/* Location Info (Bangla Labels) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">জেলা (District)</label>
                    <select 
                       required
                       className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                       value={formData.district}
                       onChange={e => setFormData({...formData, district: e.target.value})}
                    >
                       <option value="">Select District</option>
                       {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">উপজেলা (Upazila)</label>
                    <select 
                       required
                       className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                       value={formData.upazila}
                       onChange={e => setFormData({...formData, upazila: e.target.value})}
                    >
                       <option value="">Select Upazila</option>
                       {THANAS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">থানা (Thana)</label>
                    <input 
                      required 
                      type="text" 
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      value={formData.policeStation}
                      onChange={e => setFormData({...formData, policeStation: e.target.value})}
                    />
                 </div>
                 <div>
                     <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Quantity</label>
                     <input 
                        type="number" 
                        min="1"
                        readOnly
                        className="w-full p-2.5 bg-gray-100 border border-gray-200 rounded-lg text-gray-500"
                        value={formData.quantity}
                     />
                 </div>
              </div>

              <div>
                 <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Address (House, Road, Block)</label>
                 <textarea 
                    required 
                    rows={2} 
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                 ></textarea>
              </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                     <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Additional Notes (Optional)</label>
                     <input 
                        type="text" 
                        className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        value={formData.notes}
                        onChange={e => setFormData({...formData, notes: e.target.value})}
                     />
                  </div>
                  <div>
                     <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Delivery Instructions (Optional)</label>
                     <input 
                        type="text" 
                        className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        value={formData.deliveryNotes}
                        onChange={e => setFormData({...formData, deliveryNotes: e.target.value})}
                     />
                  </div>
               </div>

              {/* Payment Method */}
              <div>
                 <label className="block text-xs font-bold text-gray-700 uppercase mb-3">Select Payment Method</label>
                 <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {['COD', 'bKash', 'Nagad', 'Rocket', 'Bank'].map(method => (
                       <div 
                          key={method}
                          onClick={() => setFormData({...formData, paymentMethod: method as any})}
                          className={`cursor-pointer rounded-lg border p-2 flex flex-col items-center justify-center gap-1 transition-all ${formData.paymentMethod === method ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500' : 'border-gray-200 hover:bg-gray-50'}`}
                       >
                          {method === 'COD' && <Banknote size={20} className="text-emerald-600" />}
                          {method === 'Bank' && <Landmark size={20} className="text-gray-600" />}
                          {(method !== 'COD' && method !== 'Bank') && <Smartphone size={20} className="text-blue-600" />}
                          <span className="text-[10px] font-bold text-gray-700">{method}</span>
                       </div>
                    ))}
                 </div>
                 {renderPaymentDetails()}
              </div>

              <div className="pt-4">
                 <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                    Confirm Order
                 </button>
              </div>
           </form>
        </div>
      </div>
    </div>
  );
};

export default OrderFormModal;