import { apiClient, type ApiResponse } from '../../services/apiClient';
import type { Order, OrderInput } from './types';

export const orderApi = {
  create: async (input: OrderInput) => (await apiClient.post<ApiResponse<Order>>('/orders', input)).data.data,
  get: async (id: string) => (await apiClient.get<ApiResponse<Order>>(`/orders/${id}`)).data.data,
  /** Admin only. Newest first; pass the oldest bill number you already have as `before` to get the next page. */
  list: async (params: { limit?: number; before?: number } = {}) =>
    (await apiClient.get<ApiResponse<Order[]>>('/orders', { params })).data.data,
};
