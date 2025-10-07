import api from './api';

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface VerifyResetCodeData {
  resetCode: string;
}

export interface ResetPasswordData {
  email: string;
  newPassword: string;
}

export const authService = {
  register: async (data: RegisterData) => {
    const response = await api.post('/api/v1/auth/signup', data);
    return response.data;
  },

  login: async (data: LoginData) => {
    const response = await api.post('/api/v1/auth/signin', data);
    return response.data;
  },

  forgotPassword: async (data: ForgotPasswordData) => {
    const response = await api.post('/api/v1/auth/forgotPasswords', data);
    return response.data;
  },

  verifyResetCode: async (data: VerifyResetCodeData) => {
    const response = await api.post('/api/v1/auth/verifyResetCode', data);
    return response.data;
  },

  resetPassword: async (data: ResetPasswordData) => {
    const response = await api.put('/api/v1/auth/resetPassword', data);
    return response.data;
  },
};
