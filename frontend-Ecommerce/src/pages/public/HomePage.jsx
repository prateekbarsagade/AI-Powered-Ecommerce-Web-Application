import React, { useState, useEffect } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import ProductGrid from '../../components/product/ProductGrid';
import Pagination from '../../components/common/Pagination';
import { getAllProducts } from '../../api/productApi';
import { ScaleLoader } from 'react-spinners';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const pageSize = 8;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsTransitioning(true);
        if (currentPage === 0 && products.length === 0) setLoading(true);
        
        const response = await getAllProducts(currentPage, pageSize);
        
        if (response.data && response.data.content) {
          setProducts(response.data.content);
          setTotalPages(response.data.totalPages);
        } else if (Array.isArray(response.data)) {
          setProducts(response.data);
          setTotalPages(1);
        } else {
          setError("Received unexpected data format from server.");
        }
        setError(null);
      } catch (err) {
        setError(`Connection Error: ${err.message || 'Check if backend is running'}`);
      } finally {
        setLoading(false);
        setIsTransitioning(false);
      }
    };

    fetchProducts();
    
    // Smoothly scroll to the top of products, not the whole page hero
    const productHeader = document.getElementById('featured-products');
    if (productHeader && !loading) {
      productHeader.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentPage]);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      <main className="flex-grow container mx-auto py-8">
        {/* Hero Section */}
        <div className="mb-12 bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-8 sm:p-12 text-white shadow-2xl mx-4 overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-4xl sm:text-6xl font-extrabold mb-6 leading-tight">
              Summer Sale is <span className="text-yellow-400">LIVE!</span>
            </h1>
            <p className="text-lg sm:text-xl opacity-90 mb-8 max-w-lg">
              Get up to 50% off on your favorite electronics. Premium quality products at your doorstep.
            </p>
            <button className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold text-lg hover:bg-yellow-400 hover:text-blue-900 transition-all shadow-lg active:scale-95">
              Shop Now
            </button>
          </div>
          <div className="absolute right-0 bottom-0 opacity-20 hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80" 
              alt="Hero BG" 
              className="w-[500px] h-full object-cover transform rotate-12 translate-x-20 translate-y-20"
            />
          </div>
        </div>

        {/* Product Section Header */}
        <div id="featured-products" className="mb-8 px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 scroll-mt-24">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Featured Products</h2>
              <p className="text-gray-500 mt-1">Discover our latest collection of premium items</p>
            </div>
            {isTransitioning && (
              <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-xs font-bold animate-pulse border border-blue-100">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></div>
                Updating...
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <span className="px-5 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold shadow-sm cursor-pointer hover:border-blue-500 hover:text-blue-600 transition-all active:scale-95">
              Filter
            </span>
            <span className="px-5 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold shadow-sm cursor-pointer hover:border-blue-500 hover:text-blue-600 transition-all active:scale-95">
              Refine: Latest
            </span>
          </div>
        </div>

        {/* Content Area */}
        <div className="px-4 pb-12">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4 text-gray-500">
              <ScaleLoader color="#2563eb" />
              <p className="font-medium animate-pulse">Loading amazing products...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-100 rounded-2xl p-8 text-center">
              <p className="text-red-600 font-semibold">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="mt-4 px-6 py-2 bg-red-600 text-white rounded-full font-medium hover:bg-red-700 transition-colors shadow-lg shadow-red-200"
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className={`transition-all duration-500 ease-in-out ${isTransitioning ? 'opacity-40 grayscale-[0.5]' : 'opacity-100'}`}>
              <ProductGrid products={products} />
              <Pagination 
                totalPages={totalPages} 
                currentPage={currentPage} 
                onPageChange={handlePageChange} 
              />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
