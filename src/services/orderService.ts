import api from './api';

export interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

export const orderService = {
  createCashOrder: async (cartId: string, shippingAddress: ShippingAddress) => {
    const response = await api.post(`/api/v1/orders/${cartId}`, { shippingAddress });
    return response.data;
  },

  checkoutSession: async (cartId: string, shippingAddress: ShippingAddress) => {
    const response = await api.post(
      `/api/v1/orders/checkout-session/${cartId}`,
      { shippingAddress },
      {
        params: {
          url: window.location.origin,
        },
      }
    );
    return response.data;
  },

  getUserOrders: async () => {
    const response = await api.get('/api/v1/orders/user');
    return response.data;
  },
};
