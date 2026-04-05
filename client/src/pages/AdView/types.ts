export interface AdSpec {
  label: string;
  value: string;
}

export interface AdViewItem {
  id: string;
  title: string;
  price: number;
  createdAt: string;
  updatedAt?: string;
  description?: string;
  photos: string[];
  specs: AdSpec[];
  missingFields: string[];
}
