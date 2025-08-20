import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

export const registerUser = (userData) => API.post("/auth/register", userData);

export const loginUser = (userData) => API.post("/auth/login", userData);

export const createShop = (shopData, token) =>
  API.post("/shops/", shopData, {
    headers: { Authorization: `Bearer ${token}` },
  });
export const getSpecificShop = (id, token) =>
  API.get(`/shops/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addProduct = (productData, token) =>
  API.post("/products/", productData, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getProductsByShop = (shopId, token) =>
  API.get(`/products/${shopId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateShop = (id, shopData, token) => {
  return API.put(`/shops/${id}`, shopData, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const updateProduct = (id, productData, token) => {
  return API.put(`/products/${id}`, productData, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export default API;

export const getShops = () => API.get("/shops/");
