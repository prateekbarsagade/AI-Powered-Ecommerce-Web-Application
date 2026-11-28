import React from 'react';
import { MdSearch, MdShoppingCart, MdLogin, MdPersonAdd, MdHome, MdPerson, MdLogout } from 'react-icons/md';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div 
            onClick={() => navigate('/')}
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer group"
          >
            <div className="bg-blue-600 p-2 rounded-lg group-hover:bg-blue-700 transition-colors">
              <MdShoppingCart className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              ShopHub
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8 hidden sm:block">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-gray-100 border-none rounded-full py-2.5 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 transition-all duration-300 group-hover:bg-gray-200"
              />
              <MdSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-1 sm:gap-6">
            <Link to="/" className="flex flex-col items-center text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-md group">
              <MdHome size={22} className="group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-medium mt-1 uppercase tracking-wider">Home</span>
            </Link>

            {user ? (
              <>
                <Link to="/profile" className="flex flex-col items-center text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-md group">
                  <MdPerson size={22} className="group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-medium mt-1 uppercase tracking-wider">Profile</span>
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="flex flex-col items-center text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-md group">
                  <MdLogin size={22} className="group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-medium mt-1 uppercase tracking-wider">Login</span>
                </Link>

                <Link to="/register" className="flex flex-col items-center text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-md group">
                  <MdPersonAdd size={22} className="group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-medium mt-1 uppercase tracking-wider">Register</span>
                </Link>
              </>
            )}

            <Link to="/cart" className="relative flex flex-col items-center text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-md group">
              <MdShoppingCart size={22} className="group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-medium mt-1 uppercase tracking-wider">Cart</span>
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center border-2 border-white animate-bounce-short">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
