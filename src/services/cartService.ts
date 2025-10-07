import api from './api';

export const cartService = {
  getCart: async () => {
    const response = await api.get('/api/v1/cart');
    return response.data;
  },

  addToCart: async (productId: string) => {
    const response = await api.post('/api/v1/cart', { productId });
    return response.data;
  },

  updateCartItemQuantity: async (productId: string, count: number) => {
    const response = await api.put(`/api/v1/cart/${productId}`, { count });
    return response.data;
  },

  removeFromCart: async (productId: string) => {
    const response = await api.delete(`/api/v1/cart/${productId}`);
    return response.data;
  },

  clearCart: async () => {
    const response = await api.delete('/api/v1/cart');
    return response.data;
  },

  applyCoupon: async (coupon: string) => {
    const response = await api.put('/api/v1/cart/applyCoupon', { coupon });
    return response.data;
  },
};
