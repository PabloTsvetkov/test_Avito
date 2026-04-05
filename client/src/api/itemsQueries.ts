import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { mapApiDetailItemToAdViewItem, mapApiListItemToAdListItem } from './mappers';
import { getItemById, getItems, updateItem } from './itemsApi';
import type { GetItemsParams, UpdateItemPayload } from './types';

export function useItemsQuery(params: GetItemsParams) {
  return useQuery({
    queryKey: [
      'items',
      params.q ?? '',
      params.limit ?? 0,
      params.skip ?? 0,
      params.needsRevision ?? false,
      params.categories?.join(',') ?? '',
      params.sortColumn ?? '',
      params.sortDirection ?? '',
    ],
    queryFn: async () => {
      const response = await getItems(params);
      return {
        items: response.items.map(mapApiListItemToAdListItem),
        total: response.total,
      };
    },
    placeholderData: keepPreviousData,
  });
}

export function useItemQuery(id?: string) {
  return useQuery({
    queryKey: ['item', id],
    enabled: Boolean(id),
    queryFn: async () => {
      if (!id) {
        return null;
      }

      const data = await getItemById(id);
      return data ? mapApiDetailItemToAdViewItem(data) : null;
    },
  });
}

export function useItemRawQuery(id?: string) {
  return useQuery({
    queryKey: ['item-raw', id],
    enabled: Boolean(id),
    queryFn: async () => {
      if (!id) {
        return null;
      }

      return getItemById(id);
    },
  });
}

export function useUpdateItemMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: UpdateItemPayload }) => updateItem(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      queryClient.invalidateQueries({ queryKey: ['item', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['item-raw', variables.id] });
    },
  });
}
