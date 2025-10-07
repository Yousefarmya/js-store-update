import api from './api';

export const productsService = {
  getAllProducts: async (page: number = 1) => {
    const response = await api.get(`/api/v1/products?page=${page}`);
    return response.data;
  },

  getProductById: async (id: string) => {
    const response = await api.get(`/api/v1/products/${id}`);
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get('/api/v1/categories');
    return response.data;
  },

  getCategoryById: async (id: string) => {
    const response = await api.get(`/api/v1/categories/${id}`);
    return response.data;
  },

  getSubcategories: async (categoryId: string) => {
    const response = await api.get(`/api/v1/categories/${categoryId}/subcategories`);
    return response.data;
  },

  getBrands: async () => {
    const response = await api.get('/api/v1/brands');
    return response.data;
  },

  getBrandById: async (id: string) => {
    const response = await api.get(`/api/v1/brands/${id}`);
    return response.data;
  },
};
