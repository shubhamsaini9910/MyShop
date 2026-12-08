import api from "./api";
export const cartService = {
  get: (userId) => api.get(`/api/cart/${userId}`),
  add: (userId, data) => api.post(`/api/cart/${userId}`, data),
  update: (userId, itemId, data) => api.put(`/api/cart/${userId}/${itemId}`, data),
  remove: (userId, itemId) => api.delete(`/api/cart/${userId}/${itemId}`)
};
