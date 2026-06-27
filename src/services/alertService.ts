import api from "../utils/api";
import type { ApiResponse } from "./userService";

export interface Alert {
  id: number;
  pool_id: string;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
  pool?: {
    id: string;
    name: string;
    lab_location?: {
      id: string;
      name: string;
    };
  };
}

export const alertService = {
  getAlerts: async (): Promise<ApiResponse<Alert[]>> => {
    const response = await api.get<ApiResponse<Alert[]>>("/alerts");
    return response.data;
  },

  markAsRead: async (id: number): Promise<ApiResponse<Alert>> => {
    const response = await api.put<ApiResponse<Alert>>(`/alerts/${id}/read`);
    return response.data;
  },

  markAllAsRead: async (): Promise<ApiResponse<null>> => {
    const response = await api.put<ApiResponse<null>>("/alerts/read-all");
    return response.data;
  },
};
