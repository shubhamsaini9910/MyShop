import api from "./api";
export const categoryService = {
  getAll: () => api.get("/api/categories"),
  create: (data) => api.post("/api/categories", data)
};
