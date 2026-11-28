import React from 'react';
import { MdStar, MdShoppingCart, MdFavoriteBorder } from 'react-icons/md';
import { useCart } from '../../context/CartContext.jsx';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  // Random rating generator for demonstration as requested
  const rating = product.rating || (Math.random() * (5 - 3.5) + 3.5).toFixed(1);
  const reviews = Math.floor(Math.random() * 200) + 50;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Assuming product response contains productId or id
    addToCart(product.id);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col h-full hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.stockQuantity < 10 && (
            <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">
              Low Stock
            </span>
          )}
        </div>

        <button className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full text-gray-600 hover:text-red-500 shadow-sm transition-all transform translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">
          <MdFavoriteBorder size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-2">
          <h3 className="text-lg font-bold text-gray-800 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-gray-500 text-sm line-clamp-2 h-10 mt-1">
            {product.description}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          <div className="flex items-center text-yellow-400">
            <MdStar size={16} fill="currentColor" />
          </div>
          <span className="text-sm font-semibold text-gray-700">{rating}</span>
          <span className="text-xs text-gray-400">({reviews} reviews)</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-extrabold text-blue-600">
              ₹{product.price.toLocaleString()}
            </span>
            <span className="text-[10px] text-gray-400 font-medium">Free Delivery</span>
          </div>
          
          <button 
            onClick={handleAddToCart}
            title="Add to Cart"
            className="bg-gray-900 hover:bg-blue-600 text-white p-3 rounded-xl transition-colors shadow-md active:scale-95 duration-200"
          >
            <MdShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
