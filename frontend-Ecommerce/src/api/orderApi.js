import axiosInstance from "./axiosInstance";

export const createOrder = (data) => {
  return axiosInstance.post("/orders", data);
};