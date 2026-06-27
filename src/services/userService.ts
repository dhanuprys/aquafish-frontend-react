import api from '../utils/api';

export interface UserRole {
  id: number;
  name: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
  roles?: UserRole[];
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface CreateUserPayload {
  name: string;
  email: string;
  password?: string;
  role: string;
}

export const userService = {
  getUsers: async (page: number = 1, perPage: number = 15): Promise<PaginatedResponse<User>> => {
    const response = await api.get<PaginatedResponse<User>>(`/users?page=${page}&per_page=${perPage}`);
    return response.data;
  },

  createUser: async (payload: CreateUserPayload): Promise<ApiResponse<User>> => {
    const response = await api.post<ApiResponse<User>>('/users', payload);
    return response.data;
  },

  updateUser: async (id: number, payload: Partial<CreateUserPayload>): Promise<ApiResponse<User>> => {
    const response = await api.put<ApiResponse<User>>(`/users/${id}`, payload);
    return response.data;
  },

  deleteUser: async (id: number): Promise<ApiResponse<null>> => {
    const response = await api.delete<ApiResponse<null>>(`/users/${id}`);
    return response.data;
  },

  getRoles: async (): Promise<ApiResponse<UserRole[]>> => {
    const response = await api.get<ApiResponse<UserRole[]>>('/roles');
    return response.data;
  },

  getPermissions: async (): Promise<ApiResponse<any[]>> => {
    const response = await api.get<ApiResponse<any[]>>('/permissions');
    return response.data;
  },

  createRole: async (payload: { name: string; permissions: string[] }): Promise<ApiResponse<UserRole>> => {
    const response = await api.post<ApiResponse<UserRole>>('/roles', payload);
    return response.data;
  },

  updateRole: async (id: number, payload: { name?: string; permissions?: string[] }): Promise<ApiResponse<UserRole>> => {
    const response = await api.put<ApiResponse<UserRole>>(`/roles/${id}`, payload);
    return response.data;
  },

  deleteRole: async (id: number): Promise<ApiResponse<null>> => {
    const response = await api.delete<ApiResponse<null>>(`/roles/${id}`);
    return response.data;
  }
};
