import api from '../utils/api';

export interface Pool {
  id: string;
  user_id: number;
  lab_location_id: string | null;
  name: string;
  location: string | null;
  fish_count: number;
  api_key: string;
  created_at: string;
  updated_at: string;
}

interface CreatePoolPayload {
  name: string;
  location?: string;
  fish_count: number;
  lab_location_id?: string | null;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const poolService = {
  getPools: async (): Promise<ApiResponse<Pool[]>> => {
    const response = await api.get<ApiResponse<Pool[]>>('/pools');
    return response.data;
  },

  getPoolDetail: async (id: string): Promise<ApiResponse<Pool & { sensor_data: any[] }>> => {
    const response = await api.get<ApiResponse<Pool & { sensor_data: any[] }>>(`/pools/${id}`);
    return response.data;
  },

  createPool: async (payload: CreatePoolPayload): Promise<ApiResponse<Pool>> => {
    const response = await api.post<ApiResponse<Pool>>('/pools', payload);
    return response.data;
  },

  updatePool: async (id: string, payload: Partial<CreatePoolPayload>): Promise<ApiResponse<Pool>> => {
    const response = await api.put<ApiResponse<Pool>>(`/pools/${id}`, payload);
    return response.data;
  },

  deletePool: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete<ApiResponse<null>>(`/pools/${id}`);
    return response.data;
  },
};
