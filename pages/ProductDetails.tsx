
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, Heart, Share2, Camera, User, ShoppingCart, Minus, Plus } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '../constants';
import OrderFormModal from '../components/OrderFormModal';
import { Review } from '../types';

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];
  
  // Try to find seller in mock or default to a generic object if missing (since we cleared mock sellers)
  const defaultSeller = {
     id: 'admin',
     name: 'Omar E-Commerce Official',
     logo: 'https://ui-avatars.com/api/?name=Admin',
     address: 'Dhaka, Bangladesh'
  };
  
  // Note: In a real app we would fetch seller details by ID here. 
  // For now we use product.sellerName and default values if linked seller is missing from storage.
  const seller = {
     ...defaultSeller,
     name: product.sellerName,
     id: product.sellerId
  };

  const [activeTab, setActiveTab] = useState<'desc' | 'reviews'>('desc');
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  
  // Review Form State
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewImage, setReviewImage] = useState<string | null>(null);
  const [localReviews, setLocalReviews] = useState<Review[]>(MOCK_REVIEWS);

  const handleAddToCart = () => {
    alert(`Added ${quantity} item(s) to cart!`);
    // Logic to save to local storage cart would go here
  };

  const handleQuantityChange = (type: 'inc' | 'dec') => {
    if (type === 'inc') {
      setQuantity(prev => Math.min(prev + 1, product.stock));
    } else {
      setQuantity(prev => Math.max(prev - 1, 1));
    }
  };

  const handleReviewImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitReview = () => {
    if (!reviewText) return;

    const newReview: Review = {
      id: `r-${Date.now()}`,
      userId: 'currentUser', // Simulate current user
      userName: 'You', 
      rating: reviewRating,
      comment: reviewText,
      date: 'Just now',
      verified: true,
      image: reviewImage || undefined
    };

    setLocalReviews([newReview, ...localReviews]);
    setReviewText('');
    setReviewImage(null);
    setReviewRating(5);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      <OrderFormModal 
        product={product} 
        quantity={quantity}
        isOpen={isOrderModalOpen} 
        onClose={() => setIsOrderModalOpen(false)} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Product Section */}
          <div className="lg:col-span-2 space-y-8">
             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 md:p-8 bg-gray-50 flex items-center justify-center border-b border-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="max-w-full h-auto max-h-[500px] rounded-xl shadow-lg"
                  />
                </div>

                <div className="p-6 md:p-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-emerald-600 font-semibold bg-emerald-50 px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                      {product.category}
                    </span>
                    <button className="text-gray-400 hover:text-red-500 transition-colors bg-gray-50 p-2 rounded-full">
                      <Heart size={20} />
                    </button>
                  </div>

                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{product.title}</h1>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-1">
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map(star => (
                           <Star key={star} className={`fill-current ${star <= Math.round(product.rating) ? '' : 'text-gray-300'}`} size={18} />
                        ))}
                      </div>
                      <span className="font-bold text-gray-900 ml-2">{product.rating}</span>
                    </div>
                    <span className="text-gray-300">|</span>
                    <span className="text-gray-500 text-sm">{product.reviews} Reviews</span>
                    <span className="text-gray-300">|</span>
                    <span className={`${product.stock > 0 ? 'text-green-600' : 'text-red-500'} text-sm font-bold`}>
                       {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                    </span>
                  </div>

                  <div className="mb-8 p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span className="text-4xl font-bold text-emerald-700">৳{product.price.toLocaleString()}</span>
                      <span className="text-lg text-gray-400 line-through">৳{(product.price * 1.2).toLocaleString()}</span>
                    </div>
                    
                    {/* Quantity Selector */}
                    <div className="flex items-center bg-white border border-gray-200 rounded-lg">
                       <button 
                          onClick={() => handleQuantityChange('dec')}
                          className="p-3 text-gray-600 hover:text-emerald-600 hover:bg-gray-50 rounded-l-lg transition-colors"
                          disabled={quantity <= 1}
                        >
                          <Minus size={16} />
                       </button>
                       <span className="w-12 text-center font-bold text-gray-900">{quantity}</span>
                       <button 
                          onClick={() => handleQuantityChange('inc')}
                          className="p-3 text-gray-600 hover:text-emerald-600 hover:bg-gray-50 rounded-r-lg transition-colors"
                          disabled={quantity >= product.stock}
                        >
                          <Plus size={16} />
                       </button>
                    </div>
                  </div>
                  
                  {/* Seller Info */}
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100 mb-8">
                     <img src={seller.logo} alt={seller.name} className="w-12 h-12 rounded-full object-cover bg-white" />
                     <div className="flex-1">
                        <p className="text-xs text-gray-500">Sold by</p>
                        <Link to={`/seller/${seller.id}`} className="font-bold text-gray-900 hover:text-emerald-600 transition-colors block">
                           {seller.name}
                        </Link>
                     </div>
                     <div className="text-right text-xs text-gray-500">
                        <div className="flex items-center gap-1 justify-end"><MapPin size={12}/> {seller.address}</div>
                     </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-8">
                     <button 
                        onClick={() => setIsOrderModalOpen(true)}
                        className="flex-1 bg-slate-900 text-white py-3.5 rounded-lg font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20 transform hover:-translate-y-0.5"
                     >
                        Buy Now
                     </button>
                     <button 
                        onClick={handleAddToCart}
                        className="flex-1 bg-white border border-slate-900 text-slate-900 py-3.5 rounded-lg font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                     >
                        <ShoppingCart size={18} /> Add to Cart
                     </button>
                  </div>

                  {/* Description Tabs */}
                  <div className="border-t border-gray-100 pt-6">
                     <div className="flex gap-6 mb-4">
                        <button 
                          onClick={() => setActiveTab('desc')}
                          className={`font-bold pb-2 border-b-2 transition-colors ${activeTab === 'desc' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500'}`}
                        >
                           Description
                        </button>
                        <button 
                           onClick={() => setActiveTab('reviews')}
                           className={`font-bold pb-2 border-b-2 transition-colors ${activeTab === 'reviews' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500'}`}
                        >
                           Reviews ({localReviews.length})
                        </button>
                     </div>
                     
                     {activeTab === 'desc' ? (
                        <div className="prose max-w-none text-gray-600 text-sm leading-relaxed animate-fade-in">
                           <p>Experience the premium quality of our {product.title}. Sourced directly from {product.sellerName}, this item represents the finest craftsmanship available in Bangladesh. Perfect for daily use or special occasions.</p>
                           <ul className="list-disc pl-5 mt-4 space-y-2">
                              <li>High quality material ensuring durability</li>
                              <li>Authentic design verified by our quality control</li>
                              <li>Fast nationwide delivery available</li>
                              <li>Available in multiple variations</li>
                           </ul>
                        </div>
                     ) : (
                        <div className="space-y-8 animate-fade-in">
                           {/* Add Review Form */}
                           <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                              <h3 className="font-bold text-gray-900 mb-3 text-sm">Write a Review</h3>
                              <div className="flex items-center gap-2 mb-3">
                                 {[1, 2, 3, 4, 5].map(star => (
                                    <button key={star} onClick={() => setReviewRating(star)}>
                                       <Star className={`${star <= reviewRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} size={20} />
                                    </button>
                                 ))}
                              </div>
                              <textarea 
                                 className="w-full p-3 border border-gray-200 rounded-lg text-sm mb-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                 placeholder="Share your experience..."
                                 rows={3}
                                 value={reviewText}
                                 onChange={(e) => setReviewText(e.target.value)}
                              ></textarea>
                              
                              {reviewImage && (
                                <div className="mb-3 relative inline-block">
                                  <img src={reviewImage} alt="Preview" className="h-20 w-20 object-cover rounded-lg border border-gray-200" />
                                  <button onClick={() => setReviewImage(null)} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5">
                                    <span className="sr-only">Remove</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                                  </button>
                                </div>
                              )}

                              <div className="flex justify-between items-center">
                                 <label className="flex items-center gap-2 text-xs font-bold text-gray-600 bg-white border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 cursor-pointer">
                                    <Camera size={14} /> Add Photos
                                    <input type="file" accept="image/*" className="hidden" onChange={handleReviewImageUpload} />
                                 </label>
                                 <button onClick={handleSubmitReview} className="bg-emerald-600 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-emerald-700">
                                    Submit Review
                                 </button>
                              </div>
                           </div>

                           {/* Review List */}
                           <div className="space-y-4">
                              {localReviews.length > 0 ? localReviews.map(review => (
                                 <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                                    <div className="flex items-start gap-3">
                                       <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 overflow-hidden">
                                          <User size={16} />
                                       </div>
                                       <div className="flex-1">
                                          <div className="flex justify-between mb-1">
                                             <span className="font-bold text-sm text-gray-900">{review.userName}</span>
                                             <span className="text-xs text-gray-400">{review.date}</span>
                                          </div>
                                          <div className="flex text-yellow-400 mb-2">
                                             {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={12} className={i < review.rating ? 'fill-current' : 'text-gray-200'} />
                                             ))}
                                          </div>
                                          <p className="text-sm text-gray-600 mb-2">{review.comment}</p>
                                          {review.image && (
                                            <img src={review.image} alt="Review attachment" className="h-20 w-auto rounded-lg border border-gray-200 object-cover" />
                                          )}
                                       </div>
                                    </div>
                                 </div>
                              )) : (
                                <p className="text-center text-gray-400 text-sm">No reviews yet. Be the first to review!</p>
                              )}
                           </div>
                        </div>
                     )}
                  </div>
                </div>
             </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
               <div className="text-center mb-6">
                 <h3 className="font-bold text-gray-900">Why Shop With Us?</h3>
                 <p className="text-xs text-gray-500 mt-1">Trusted by 10,000+ Customers</p>
               </div>
               
               <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                     <div className="bg-emerald-100 p-2 rounded-full text-emerald-600"><Share2 size={16}/></div>
                     <div>
                        <p className="text-xs font-bold text-gray-900">Easy Returns</p>
                        <p className="text-[10px] text-gray-500">7 day return policy</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                     <div className="bg-blue-100 p-2 rounded-full text-blue-600"><MapPin size={16}/></div>
                     <div>
                        <p className="text-xs font-bold text-gray-900">Nationwide Delivery</p>
                        <p className="text-[10px] text-gray-500">To all 64 districts</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                     <div className="bg-purple-100 p-2 rounded-full text-purple-600"><Star size={16}/></div>
                     <div>
                        <p className="text-xs font-bold text-gray-900">Quality Verified</p>
                        <p className="text-[10px] text-gray-500">Inspected by our team</p>
                     </div>
                  </div>
               </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
