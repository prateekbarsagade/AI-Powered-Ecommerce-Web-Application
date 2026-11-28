import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { createOrder, verifyPayment } from '../../api/paymentApi';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
    const { cartItems, totalPrice, getCartItems } = useCart();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const openRazorpay = (order) => {
        const options = {
            key: "rzp_test_S0AGBk2HEG45dA", // Replace with your actual Razorpay Key ID from Dashboard
            amount: order.amount,
            currency: order.currency || "INR",
            name: "Ecommerce Store",
            description: "Order Payment",
            order_id: order.razorpayOrderId,

            handler: async function (response) {
                try {
                    setLoading(true);
                    const result = await verifyPayment({
                        razorpayOrderId: response.razorpay_order_id,
    razorpayPaymentId: response.razorpay_payment_id,
    razorpaySignature: response.razorpay_signature
                    });

                    console.log(razorpayOrderId);
                    
                    if (result) {
                        alert("Payment successful! Your order has been placed.");
                        await getCartItems();
                        navigate('/order-history');
                    } else {
                        alert("Payment verification failed. Please check your order history.");
                        navigate('/order-history');
                    }
                } catch (error) {
                    console.error("Verification error:", error);
                    alert("Order processed. Please check history for confirmation.");
                    navigate('/order-history');
                } finally {
                    setLoading(false);
                }
            },

            modal: {
                ondismiss: function() {
                    setLoading(false);
                }
            },

            theme: {
                color: "#2563eb"
            }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    const handlePayNow = async () => {
        if (cartItems.length === 0) return;
        
        setLoading(true);
        try {
            const userIdValue = user?.userId || user?.id || 8;
            
            // Step 1: Create order on backend
            const order = await createOrder({ userId: userIdValue });
            
            if (order && order.razorpayOrderId) {
                // Step 2: Open Razorpay UI (Redirects user to the payment popup)
                openRazorpay(order);
            } else {
                alert("Could not initialize payment. Order details missing.");
                setLoading(false);
            }
            
        } catch (error) {
            console.error("Order initiation failed:", error);
            alert("Failed to initiate order. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-white font-sans">
            <Navbar />
            
            <main className="flex-grow py-12 max-w-3xl mx-auto w-full px-4">
                <h1 className="text-3xl font-bold mb-8">Checkout</h1>
                
                <div className="border rounded-lg overflow-hidden mb-8">
                    <div className="bg-gray-50 px-6 py-4 border-b font-semibold text-gray-700">
                        Product List
                    </div>
                    <div className="divide-y">
                        {cartItems.map(item => (
                            <div key={item.id} className="p-6 flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <img 
                                        src={item.imageUrl || 'https://via.placeholder.com/60'} 
                                        alt={item.productName} 
                                        className="w-16 h-16 object-cover rounded"
                                    />
                                    <div>
                                        <h3 className="font-medium text-gray-900">{item.productName}</h3>
                                        <p className="text-sm text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-1">Quantity: {item.quantity}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="font-bold text-lg">₹{(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="bg-gray-50 px-6 py-6 border-t flex justify-between items-center">
                        <span className="text-xl font-bold">Total Amount:</span>
                        <span className="text-2xl font-extrabold text-blue-600">₹{totalPrice.toLocaleString()}</span>
                    </div>
                </div>

                <button
                    onClick={handlePayNow}
                    disabled={loading || cartItems.length === 0}
                    className={`w-full py-4 rounded-lg font-bold text-white transition-all text-lg ${
                        loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98]'
                    }`}
                >
                    {loading ? 'Processing...' : 'Pay Now'}
                </button>
            </main>
            
            <Footer />
        </div>
    );
};

export default CheckoutPage;
