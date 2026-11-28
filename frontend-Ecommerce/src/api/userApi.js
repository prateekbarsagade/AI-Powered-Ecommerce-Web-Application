import axiosInstance from "./axiosInstance";

//  CREATE USER
export const createUser = (data) => {
  return axiosInstance.post("/users", data);
};

// GET USER BY ID
export const getUserById = (id) => {
  return axiosInstance.get(`/users/${id}`);
};

// GET ALL USERS
export const getAllUsers = () => {
  return axiosInstance.get("/users");
};

// UPDATE USER
export const updateUser = (id, data) => {
  return axiosInstance.put(`/users/${id}`, data);
};

// GET USER PROFILE (ME)
export const getUserProfile = () => {
  return axiosInstance.get("/users/me");
};

// UPDATE USER PROFILE (ME)
export const updateUserProfile = (data) => {
  return axiosInstance.put("/users/me", data);
};

//  DELETE USER
export const deleteUser = (id) => {
  return axiosInstance.delete(`/users/${id}`);
};