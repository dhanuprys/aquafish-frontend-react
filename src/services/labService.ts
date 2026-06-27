import api from '../utils/api';

export interface LabLocation {
  id: string;
  user_id: number;
  name: string;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  pools_count?: number;
  created_at: string;
  updated_at: string;
}

interface CreateLabPayload {
  name: string;
  address?: string;
  latitude?: number;
  longitude?: number;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const labService = {
  getLabs: async (): Promise<ApiResponse<LabLocation[]>> => {
    const response = await api.get<ApiResponse<LabLocation[]>>('/lab-locations');
    return response.data;
  },

  getLabDetail: async (id: string): Promise<ApiResponse<LabLocation & { pools: any[] }>> => {
    const response = await api.get<ApiResponse<LabLocation & { pools: any[] }>>(`/lab-locations/${id}`);
    return response.data;
  },

  createLab: async (payload: CreateLabPayload): Promise<ApiResponse<LabLocation>> => {
    const response = await api.post<ApiResponse<LabLocation>>('/lab-locations', payload);
    return response.data;
  },

  updateLab: async (id: string, payload: Partial<CreateLabPayload>): Promise<ApiResponse<LabLocation>> => {
    const response = await api.put<ApiResponse<LabLocation>>(`/lab-locations/${id}`, payload);
    return response.data;
  },

  deleteLab: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete<ApiResponse<null>>(`/lab-locations/${id}`);
    return response.data;
  }
};
