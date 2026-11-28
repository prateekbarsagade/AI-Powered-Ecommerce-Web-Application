import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchCart, addToCartApi, removeFromCartApi, decrementCartItem } from '../api/cartApi';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cartData, setCartData] = useState({ items: [], totalAmount: 0 });
    const [loading, setLoading] = useState(false);

    // Dynamic cart status
    const cartItems = cartData.items || [];
    const totalPrice = cartData.totalAmount || 0;
    const cartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 0), 0);

    const getCartItems = useCallback(async () => {
        if (!user) return;
        setLoading(true);
        try {
            const data = await fetchCart();
            setCartData(data || { items: [], totalAmount: 0 });
        } catch (error) {
            console.error("Failed to fetch cart:", error);
            setCartData({ items: [], totalAmount: 0 });
        } finally {
            setLoading(false);
        }
    }, [user]);

    // Initial load
    useEffect(() => {
        if (user) {
            getCartItems();
        } else {
            setCartData({ items: [], totalAmount: 0 });
        }
    }, [user, getCartItems]);

    const addToCart = async (productId, quantity = 1) => {
        if (!user) {
            alert("Please login first!");
            return;
        }
        
        try {
            const payload = {
                userId: user.userId || user.id,
                productId: productId,
                quantity: quantity
            };
            await addToCartApi(payload);
            await getCartItems();
        } catch (error) {
            console.error("Failed to add to cart:", error);
            alert("Error updating cart.");
        }
    };

    const removeFromCart = async (cartItemId) => {
        try {
            await removeFromCartApi(cartItemId);
            await getCartItems();
        } catch (error) {
            console.error("Failed to remove from cart:", error);
            alert("Error removing item.");
        }
    };

    const incrementItem = async (productId) => {
        await addToCart(productId, 1);
    };

    const decrementItem = async (cartItemId) => {
        try {
            // CALLING THE DISTINCTLY NAMED API FUNCTION TO AVOID RECURSION
            await decrementCartItem(cartItemId);
            // REFRESH AFTER UPDATE
            await getCartItems();
        } catch (error) {
            console.error("Failed to decrement:", error);
        }
    };

    return (
        <CartContext.Provider value={{ 
            cartItems, 
            cartCount, 
            totalPrice, 
            addToCart, 
            removeFromCart, 
            incrementItem, 
            decrementItem, 
            getCartItems, 
            loading 
        }}>
            {children}
        </CartContext.Provider>
    );
};
