import api from "./api";
export const productService = {
  getAll: () => api.get("/api/products"),
  getById: (id) => api.get(`/api/products/${id}`),
  getByCategory: (id) => api.get(`/api/products/category/${id}`),
  search: (name) => api.get("/api/products/search", { params: { name } }),
  create: (data) => api.post("/api/products", data),
  update: (id, data) => api.put(`/api/products/${id}`, data),
  remove: (id) => api.delete(`/api/products/${id}`)
};
