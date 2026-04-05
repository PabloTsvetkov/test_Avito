export type AdCategory = 'auto' | 'electronics' | 'real_estate';

export type SortOption =
  | 'title_asc'
  | 'title_desc'
  | 'new_desc'
  | 'new_asc'
  | 'price_desc'
  | 'price_asc';

export type ViewMode = 'grid' | 'list';

export interface AdListItem {
  id: string;
  title: string;
  category: AdCategory;
  price: number;
  needsRevision: boolean;
}
