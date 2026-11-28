import axiosInstance from "./axiosInstance";

// Fetch all users
export const getAllUsers = () => {
    return axiosInstance.get("/admin/users");
};

// Suspend/Unsuspend user
// Assuming the backend endpoint is /admin/users/{userId}/suspend
export const suspendUser = (userId, status) => {
    return axiosInstance.put(`/admin/users/${userId}/status`, { status });
};

// --- CATEGORY MANAGEMENT ---

// Fetch all categories
export const getAllCategories = () => {
    return axiosInstance.get("/admin/categories");
};

// Add new category
export const addCategory = (categoryData) => {
    return axiosInstance.post("/admin/categories", categoryData);
};

// Update existing category
export const updateCategory = (categoryId, categoryData) => {
    return axiosInstance.put(`/admin/categories/${categoryId}`, categoryData);
};

// Delete category
export const deleteCategory = (categoryId) => {
    return axiosInstance.delete(`/admin/categories/${categoryId}`);
};

// --- ORDER MANAGEMENT ---

// Fetch all orders
export const getAllOrders = () => {
    return axiosInstance.get("/admin/orders");
};

// Update order status
export const updateOrderStatus = (orderId, status) => {
    return axiosInstance.put(`/admin/orders/${orderId}/status`, { status });
};

// --- PRODUCT MANAGEMENT ---

// Fetch all products with pagination
export const getAllProductsAdmin = (page = 0, size = 10) => {
    return axiosInstance.get(`/admin/products?page=${page}&size=${size}`);
};

// Add new product
export const addProduct = (productData) => {
    return axiosInstance.post("/admin/products", productData);
};

// Update existing product
export const updateProduct = (productId, productData) => {
    return axiosInstance.put(`/admin/products/${productId}`, productData);
};

// Delete product
export const deleteProduct = (productId) => {
    return axiosInstance.delete(`/admin/products/${productId}`);
};