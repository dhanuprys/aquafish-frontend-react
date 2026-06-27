import api from '../utils/api';
import type { ApiResponse } from './userService';

export interface ApiToken {
  id: number;
  user_id: number;
  name: string;
  token: string;
  uses_count: number;
  last_used_at: string | null;
  created_at: string;
  updated_at: string;
}

export const apiTokenService = {
  getTokens: async (): Promise<ApiResponse<ApiToken[]>> => {
    const response = await api.get<ApiResponse<ApiToken[]>>('/api-tokens');
    return response.data;
  },
  createToken: async (name: string): Promise<ApiResponse<{token: string, token_metadata: ApiToken}>> => {
    const response = await api.post<ApiResponse<{token: string, token_metadata: ApiToken}>>('/api-tokens', { name });
    return response.data;
  },
  revokeToken: async (id: number): Promise<ApiResponse<null>> => {
    const response = await api.delete<ApiResponse<null>>(`/api-tokens/${id}`);
    return response.data;
  },
};
