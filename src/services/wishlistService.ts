import api from './api';

export const wishlistService = {
  getWishlist: async () => {
    const response = await api.get('/api/v1/wishlist');
    return response.data;
  },

  addToWishlist: async (productId: string) => {
    const response = await api.post('/api/v1/wishlist', { productId });
    return response.data;
  },

  removeFromWishlist: async (productId: string) => {
    const response = await api.delete(`/api/v1/wishlist/${productId}`);
    return response.data;
  },
};
