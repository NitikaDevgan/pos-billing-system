import { apiClient, type ApiResponse } from '../../services/apiClient';
import type { Settings, SettingsInput } from './types';

export const settingsApi = {
  get: async () => (await apiClient.get<ApiResponse<Settings>>('/settings')).data.data,
  update: async (input: SettingsInput) => (await apiClient.put<ApiResponse<Settings>>('/settings', input)).data.data,
};
