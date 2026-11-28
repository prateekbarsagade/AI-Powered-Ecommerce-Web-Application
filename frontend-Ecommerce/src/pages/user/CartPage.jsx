import React, { useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { MdAdd, MdRemove, MdDelete, MdShoppingBag, MdArrowForward } from 'react-icons/md';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const CartPage = () => {
    const { 
        cartItems, 
        cartCount, 
        totalPrice, 
        removeFromCart, 
        incrementItem, 
        decrementItem, 
        getCartItems, 
        loading 
    } = useCart();

    // Fetch latest on mount
    useEffect(() => {
        getCartItems();
    }, []);

    const renderEmptyCart = () => (
        <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 px-4">
            <div className="bg-white p-10 rounded-2xl shadow-sm text-center max-w-sm w-full transition-all hover:scale-[1.02]">
                <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                    <MdShoppingBag size={40} />
                </div>
                <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Empty Cart</h2>
                <p className="text-gray-500 mb-8 italic">Browse our collection and find something you love!</p>
                <Link 
                    to="/" 
                    className="inline-block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg hover:shadow-blue-500/30"
                >
                    Browse Collections
                </Link>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />
            
            <main className="flex-grow py-12">
                <div className="max-w-6xl mx-auto px-4">
                    {loading && cartItems.length === 0 ? (
                        <div className="text-center py-24 flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-gray-500 font-medium tracking-wide italic">Refreshing your cart...</p>
                        </div>
                    ) : cartItems.length === 0 ? (
                        renderEmptyCart()
                    ) : (
                        <div className="flex flex-col lg:flex-row gap-8 animate-fade-in">
                            {/* Items List */}
                            <div className="flex-grow">
                                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-6">
                                    <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                                        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Shopping Bag ({cartCount})</h1>
                                    </div>
                                    
                                    <div className="divide-y divide-gray-100">
                                        {cartItems.map((item) => (
                                            <div key={item.id} className="p-8 flex flex-col sm:flex-row items-center gap-8 group hover:bg-blue-50/20 transition-all duration-300">
                                                {/* Image */}
                                                <div className="w-28 h-28 bg-white border border-gray-100 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                                                    <img 
                                                        src={item.imageUrl || 'https://via.placeholder.com/150'} 
                                                        alt={item.productName} 
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                    />
                                                </div>

                                                {/* Info */}
                                                <div className="flex-grow text-center sm:text-left">
                                                    <h3 className="font-extrabold text-xl text-gray-900 mb-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                                                        {item.productName}
                                                    </h3>
                                                    <div className="flex items-center justify-center sm:justify-start gap-4">
                                                        <span className="text-blue-600 font-black text-lg">₹{item.price.toLocaleString()}</span>
                                                        <span className="text-gray-300 text-sm">|</span>
                                                        <span className="text-gray-400 text-sm italic font-medium">SKU: PDX-{item.productId}</span>
                                                    </div>
                                                </div>

                                                {/* Controls */}
                                                <div className="flex items-center gap-5 bg-gray-100/80 p-2 rounded-2xl border border-gray-200/50 shadow-inner">
                                                    <button 
                                                        onClick={() => decrementItem(item.id)}
                                                        className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-md hover:text-red-600 active:scale-90 transition-all"
                                                        title="Decrease"
                                                    >
                                                        <MdRemove size={20} />
                                                    </button>
                                                    <span className="font-black text-xl text-gray-800 w-8 text-center">{item.quantity}</span>
                                                    <button 
                                                        onClick={() => incrementItem(item.productId)}
                                                        className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-md hover:text-green-600 active:scale-90 transition-all"
                                                        title="Increase"
                                                    >
                                                        <MdAdd size={20} />
                                                    </button>
                                                </div>

                                                {/* Subtotal */}
                                                <div className="flex flex-col items-center sm:items-end gap-3 min-w-[120px]">
                                                    <div className="font-black text-2xl text-gray-900 tracking-tighter">
                                                        ₹{(item.price * item.quantity).toLocaleString()}
                                                    </div>
                                                    <button 
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-red-500 uppercase tracking-widest transition-all p-1 hover:bg-red-50 rounded-lg group"
                                                    >
                                                        <MdDelete size={18} className="group-hover:animate-shake" /> 
                                                        <span>Remove Item</span>
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Summary */}
                            <div className="w-full lg:w-96 flex-shrink-0">
                                <div className="bg-white rounded-2xl shadow-xl p-10 border border-gray-100 sticky top-28 transition-all hover:border-blue-100">
                                    <h2 className="text-xl font-black text-gray-900 mb-8 border-b pb-4 uppercase tracking-tighter">Checkout Details</h2>
                                    
                                    <div className="space-y-6 mb-10">
                                        <div className="flex justify-between items-center text-gray-500">
                                            <span className="font-medium">Total Items</span>
                                            <span className="font-black text-gray-800">{cartCount}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-gray-500">
                                            <span className="font-medium">Total Amount</span>
                                            <span className="font-black text-gray-800 italic">₹{totalPrice.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between items-center pt-6 border-t font-black text-2xl tracking-tighter">
                                            <span className="text-gray-900 uppercase text-lg">Final Bill</span>
                                            <span className="text-blue-600">₹{totalPrice.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    <Link 
                                        to="/checkout"
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl shadow-xl hover:shadow-blue-500/40 transition-all flex items-center justify-center gap-3 group uppercase tracking-widest"
                                    >
                                        <span>Proceed To Pay</span>
                                        <MdArrowForward size={22} className="group-hover:translate-x-2 transition-transform" />
                                    </Link>
                                    
                                    <div className="mt-8 pt-8 border-t border-dashed">
                                        <p className="text-[10px] text-center text-gray-400 uppercase tracking-tight font-bold">
                                            Complimentary Express Delivery Included
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CartPage;
