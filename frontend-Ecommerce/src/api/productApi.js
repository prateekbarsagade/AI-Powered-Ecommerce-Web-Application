import axiosInstance from "./axiosInstance";

export const getAllProducts = (page = 0, size = 8) => {
  return axiosInstance.get(`/products?page=${page}&size=${size}`);
};