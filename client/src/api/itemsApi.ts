import apiClient from './client';
import type { ApiDetailItem, GetItemsParams, GetItemsResponse, UpdateItemPayload } from './types';

function buildItemsQuery(params: GetItemsParams) {
  return {
    q: params.q,
    limit: params.limit,
    skip: params.skip,
    needsRevision: params.needsRevision ? true : undefined,
    categories: params.categories?.length ? params.categories.join(',') : undefined,
    sortColumn: params.sortColumn,
    sortDirection: params.sortDirection,
  };
}

export async function getItems(params: GetItemsParams) {
  const response = await apiClient.get<GetItemsResponse>('/items', {
    params: buildItemsQuery(params),
  });

  return response.data;
}

export async function getItemById(id: string) {
  const response = await apiClient.get<ApiDetailItem | { items: ApiDetailItem[] }>(`/items/${id}`);

  if ('items' in response.data) {
    return response.data.items[0] ?? null;
  }

  return response.data;
}

export async function updateItem(id: string, payload: UpdateItemPayload) {
  const response = await apiClient.put<ApiDetailItem>(`/items/${id}`, payload);
  return response.data;
}
