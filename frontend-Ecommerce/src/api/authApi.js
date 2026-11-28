import axiosInstance from "./axiosInstance";

// Login API
export const login = async (data) => {
  const response = await axiosInstance.post("/auth/login", data);
  
  // Return everything if needed
  return response.data;
};

//  Register API
export const register = async (data) => {
  const response = await axiosInstance.post("/users", data);
  return response.data;
};