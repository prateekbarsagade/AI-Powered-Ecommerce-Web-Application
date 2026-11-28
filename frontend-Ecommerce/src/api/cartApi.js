import axiosInstance from "./axiosInstance";

// Fetch cart items for a user
export const fetchCart = async () => {
  const response = await axiosInstance.get(`/cart`);
  return response.data;
};

// Add to cart
export const addToCartApi = async (cartData) => {
  const response = await axiosInstance.post("/cart/add", cartData);
  return response.data;
};

// Remove from cart
export const removeFromCartApi = async (cartItemId) => {
  const response = await axiosInstance.delete(`/cart/item/${cartItemId}`);
  return response.data;
};

// Decrement item quantity (PUT request as per backend specification)
export const decrementCartItem = async (cartItemId) => {
  const response = await axiosInstance.put(`/cart/decrement/${cartItemId}`);
  return response.data;
};