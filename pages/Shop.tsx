import React, { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight, Menu, Filter, ShoppingBag, Smartphone, Shirt, Coffee, Watch, Gift, Home as HomeIcon } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS, CATEGORIES, SLIDES } from '../constants';

const Shop: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.sellerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (cat: string) => {
    switch(cat) {
      case 'Fashion': return <Shirt size={18} />;
      case 'Electronics': return <Smartphone size={18} />;
      case 'Groceries': return <Coffee size={18} />;
      case 'Accessories': return <Watch size={18} />;
      case 'Home & Living': return <HomeIcon size={18} />;
      default: return <Gift size={18} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Top Search Bar */}
        <div className="mb-6 relative z-20">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 flex items-center p-1 focus-within:ring-2 focus-within:ring-emerald-500 transition-shadow">
            <div className="pl-4 text-gray-400">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search for products, categories, or sellers..." 
              className="w-full p-3 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="bg-slate-900 text-white px-6 py-2.5 rounded-md font-medium hover:bg-slate-800 transition-colors">
              Search
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* Left Sidebar - Categories */}
          <aside className="w-full lg:w-64 flex-shrink-0">
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
                <div className="bg-slate-900 text-white p-4 flex items-center gap-2">
                   <Menu size={20} />
                   <h3 className="font-bold text-sm uppercase tracking-wider">Categories</h3>
                </div>
                <div className="p-2 space-y-1">
                   <button 
                      onClick={() => setSelectedCategory('All')}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors ${selectedCategory === 'All' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
                   >
                      <ShoppingBag size={18} />
                      <span>All Products</span>
                   </button>
                   {CATEGORIES.map((cat, i) => (
                      <button 
                        key={i}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors ${selectedCategory === cat ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
                      >
                         {getCategoryIcon(cat)}
                         <span>{cat}</span>
                      </button>
                   ))}
                </div>
             </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1">
            
            {/* Slider Section */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg mb-8 h-[200px] md:h-[350px] group">
              {SLIDES.map((slide, index) => (
                <div 
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === activeSlide ? 'opacity-100' : 'opacity-0'}`}
                >
                  <img 
                    src={slide.image} 
                    alt={slide.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8 md:p-12">
                    <h2 className="text-2xl md:text-4xl font-bold text-white mb-2 translate-y-0 transition-transform">{slide.title}</h2>
                    <p className="text-emerald-300 font-medium text-lg mb-4">{slide.subtitle}</p>
                    <button className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold self-start hover:bg-emerald-500 hover:text-white transition-colors">
                      Shop Now
                    </button>
                  </div>
                </div>
              ))}
              
              {/* Slider Controls */}
              <button 
                onClick={() => setActiveSlide((curr) => (curr === 0 ? SLIDES.length - 1 : curr - 1))}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-colors opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                 onClick={() => setActiveSlide((curr) => (curr + 1) % SLIDES.length)}
                 className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-colors opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={24} />
              </button>
              
              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                 {SLIDES.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`w-2 h-2 rounded-full transition-all ${idx === activeSlide ? 'bg-emerald-500 w-6' : 'bg-white/50'}`}
                    />
                 ))}
              </div>
            </div>

            {/* Header for Products */}
            <div className="flex items-center justify-between mb-6">
               <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  {selectedCategory === 'All' ? 'Latest Products' : `${selectedCategory} Collection`}
                  <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full font-normal">{filteredProducts.length}</span>
               </h2>
               <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-emerald-600 font-medium bg-white border border-gray-200 px-3 py-1.5 rounded-lg">
                     <Filter size={14} /> Filter
                  </button>
               </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
               <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredProducts.map(product => (
                     <ProductCard key={product.id} product={product} />
                  ))}
               </div>
            ) : (
               <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
                  <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900">No products found</h3>
                  <p className="text-gray-500 text-sm">Try adjusting your search or category filter.</p>
               </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;