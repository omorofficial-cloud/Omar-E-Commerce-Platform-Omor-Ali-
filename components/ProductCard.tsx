import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Share2, ShoppingCart, User, Tag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  mode?: 'customer' | 'reseller';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, mode = 'customer' }) => {
  // Reseller Logic: 10% Discount from base price is their cost.
  // We simulate "Reseller Price" as 90% of Price.
  // Profit = Price - (Price * 0.9).
  const resellerPrice = Math.round(product.price * 0.9);
  const potentialProfit = product.price - resellerPrice;

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col h-full relative">
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.isVerified && (
          <div className="absolute top-1.5 right-1.5 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] font-bold text-emerald-700 shadow-sm">
            Verified
          </div>
        )}
        {mode === 'reseller' && (
           <div className="absolute top-1.5 left-1.5 bg-red-500 text-white px-1.5 py-0.5 rounded text-[10px] font-bold shadow-sm">
              -10% Off
           </div>
        )}
      </Link>

      <div className="p-3 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
           <span className="text-[10px] text-gray-500 uppercase tracking-wide bg-gray-50 px-1.5 py-0.5 rounded">{product.category}</span>
           <Link to={`/seller/${product.sellerId}`} className="flex items-center gap-1 text-[10px] text-emerald-600 hover:underline">
              <User size={10} />
              {product.sellerName}
           </Link>
        </div>
        
        <Link to={`/product/${product.id}`} className="mb-1 block flex-grow">
          <h3 className="font-medium text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-emerald-600 transition-colors">
            {product.title}
          </h3>
        </Link>
        
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3 h-3 text-yellow-400 fill-current" />
          <span className="text-xs text-gray-600">{product.rating}</span>
          <span className="text-[10px] text-gray-400">({product.reviews})</span>
        </div>

        <div className="mt-auto pt-2 border-t border-gray-50">
          <div className="flex items-end justify-between">
            <div>
               {mode === 'reseller' ? (
                  <>
                     <span className="text-xs text-gray-400 line-through">৳{product.price.toLocaleString()}</span>
                     <div className="flex items-center gap-1">
                        <span className="text-base font-bold text-emerald-600">৳{resellerPrice.toLocaleString()}</span>
                        <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1 rounded">Reseller Price</span>
                     </div>
                  </>
               ) : (
                  <span className="text-base font-bold text-gray-900">৳{product.price.toLocaleString()}</span>
               )}
            </div>
            
            {mode === 'customer' && (
               <button className="bg-gray-50 text-emerald-700 p-1.5 rounded-full hover:bg-emerald-600 hover:text-white transition-colors">
                  <ShoppingCart size={16} />
               </button>
            )}
          </div>

          {mode === 'reseller' && (
            <div className="mt-3 space-y-2">
               <div className="flex justify-between items-center text-xs bg-gray-50 p-1.5 rounded">
                  <span className="text-gray-500">Margin:</span>
                  <span className="font-bold text-emerald-600">+৳{potentialProfit}</span>
               </div>
               {/* Note: The main buy button is handled by the parent component in the Reseller Dashboard */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;