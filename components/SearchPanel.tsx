import React, { useState, useEffect } from 'react';
import { X, Search, TrendingUp, Clock } from 'lucide-react';
import { CATEGORIES, MOCK_PRODUCTS } from '../constants';
import { Link } from 'react-router-dom';

interface SearchPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchPanel: React.FC<SearchPanelProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState(MOCK_PRODUCTS);

  useEffect(() => {
    if (searchTerm) {
      const filtered = MOCK_PRODUCTS.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [searchTerm]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-white animate-fade-in flex flex-col">
      {/* Header */}
      <div className="border-b px-4 py-4 flex items-center gap-4 bg-white">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search products, categories, or brands..."
            className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />
        </div>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
          <X size={24} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {searchTerm.length > 0 ? (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase">Search Results</h3>
              {results.length > 0 ? (
                <div className="space-y-3">
                  {results.map(product => (
                    <Link 
                      key={product.id} 
                      to={`/product/${product.id}`}
                      onClick={onClose}
                      className="flex items-center gap-4 p-2 hover:bg-gray-50 rounded-lg transition-colors group"
                    >
                      <img src={product.image} alt={product.title} className="w-12 h-12 object-cover rounded-md" />
                      <div>
                        <h4 className="font-medium text-gray-900 group-hover:text-emerald-600">{product.title}</h4>
                        <p className="text-sm text-gray-500">{product.category}</p>
                      </div>
                      <div className="ml-auto font-bold text-gray-900">৳{product.price}</div>
                    </Link>
                  ))}
                </div>
              ) : (
                 <div className="text-center py-12 text-gray-500">No products found matching "{searchTerm}"</div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Recent & Trending */}
              <div>
                <div className="mb-8">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-500 mb-4 uppercase">
                    <Clock size={16} /> Recent Searches
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {['Panjabi', 'Smart Watch', 'Saree'].map((item, i) => (
                      <button key={i} className="px-3 py-1.5 bg-gray-100 rounded-full text-sm hover:bg-gray-200 text-gray-700">
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-500 mb-4 uppercase">
                    <TrendingUp size={16} /> Trending Now
                  </h3>
                  <div className="space-y-3">
                    {['Summer Collection', 'Wireless Headphones', 'Organic Foods'].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-700 cursor-pointer hover:text-emerald-600">
                        <span className="w-6 h-6 bg-emerald-50 text-emerald-600 rounded flex items-center justify-center text-xs font-bold">
                          {i + 1}
                        </span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase">Browse Categories</h3>
                <div className="grid grid-cols-2 gap-3">
                  {CATEGORIES.slice(0, 6).map((cat, i) => (
                    <Link 
                      key={i} 
                      to="/shop" 
                      onClick={onClose}
                      className="p-3 border rounded-lg text-sm text-center hover:border-emerald-500 hover:text-emerald-600 transition-colors"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPanel;
