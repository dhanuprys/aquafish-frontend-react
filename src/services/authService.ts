import api from '../utils/api';

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: any;
    roles: string[];
    permissions: string[];
    access_token: string;
    token_type: string;
  };
}

export const authService = {
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/login', payload);
    return response.data;
  },

  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/register', payload);
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/logout');
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/user');
    return response.data; // Note: This endpoint returns { user, roles, permissions } directly
  },

  updateProfile: async (payload: { name: string }) => {
    const response = await api.put('/profile', payload);
    return response.data;
  },

  updatePassword: async (payload: any) => {
    const response = await api.put('/profile/password', payload);
    return response.data;
  },

  uploadAvatar: async (file: File) => {
    const formData = new FormData();
    formData.append('avatar', file);
    const response = await api.post('/profile/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};
