export type ApiCategory = 'auto' | 'real_estate' | 'electronics';

export type ApiSortColumn = 'title' | 'createdAt' | 'price';
export type ApiSortDirection = 'asc' | 'desc';

export interface GetItemsParams {
  q?: string;
  limit?: number;
  skip?: number;
  needsRevision?: boolean;
  categories?: ApiCategory[];
  sortColumn?: ApiSortColumn;
  sortDirection?: ApiSortDirection;
}

export interface ApiListItem {
  id: number;
  category: ApiCategory;
  title: string;
  price: number | null;
  needsRevision: boolean;
}

export interface GetItemsResponse {
  items: ApiListItem[];
  total: number;
}

export interface AutoParams {
  brand?: string;
  model?: string;
  yearOfManufacture?: number;
  transmission?: 'automatic' | 'manual';
  mileage?: number;
  enginePower?: number;
}

export interface RealEstateParams {
  type?: 'flat' | 'house' | 'room';
  address?: string;
  area?: number;
  floor?: number;
}

export interface ElectronicsParams {
  type?: 'phone' | 'laptop' | 'misc';
  brand?: string;
  model?: string;
  condition?: 'new' | 'used';
  color?: string;
}

export interface ApiDetailItem {
  id: number;
  category: ApiCategory;
  title: string;
  description?: string;
  price: number | null;
  createdAt: string;
  updatedAt?: string;
  params: AutoParams | RealEstateParams | ElectronicsParams;
  needsRevision: boolean;
}

export type UpdateItemPayload = {
  category: ApiCategory;
  title: string;
  description?: string;
  price: number;
  params: AutoParams | RealEstateParams | ElectronicsParams;
};
