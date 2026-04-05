export type Category = 'auto' | 'real_estate' | 'electronics';

export type AutoParams = {
  brand?: string;
  model?: string;
  yearOfManufacture?: number;
  transmission?: 'automatic' | 'manual';
  mileage?: number;
  enginePower?: number;
};

export type RealEstateParams = {
  type?: 'flat' | 'house' | 'room';
  address?: string;
  area?: number;
  floor?: number;
};

export type ElectronicsParams = {
  type?: 'phone' | 'laptop' | 'misc';
  brand?: string;
  model?: string;
  condition?: 'new' | 'used';
  color?: string;
};

export type ItemParams = AutoParams | RealEstateParams | ElectronicsParams;

export type Item = {
  id: string;
  category: Category;
  title: string;
  description?: string;
  price: number;
  createdAt: string;
  imageUrl?: string;
  params: ItemParams;
  needsRevision: boolean;
};

export type ItemsResponse = {
  items: Item[];
  total: number;
};

export type GetItemsParams = {
  q?: string;
  limit?: number;
  skip?: number;
  needsRevision?: boolean;
  categories?: Category[];
  sortColumn?: 'title' | 'createdAt';
  sortDirection?: 'asc' | 'desc';
};
