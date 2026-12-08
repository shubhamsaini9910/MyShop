import api from "./api";
export const orderService = {
  checkout: (userId, data) => api.post(`/api/orders/checkout/${userId}`, data),
  getByUser: (userId) => api.get(`/api/orders/user/${userId}`)
};
