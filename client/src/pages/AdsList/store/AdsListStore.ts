import { create } from 'zustand';
import type { AdCategory, SortOption, ViewMode } from '../types';

const defaultCategories: AdCategory[] = ['auto', 'electronics', 'real_estate'];

type AdsListStore = {
  search: string;
  viewMode: ViewMode;
  sort: SortOption;
  selectedCategories: AdCategory[];
  onlyNeedsRevision: boolean;
  isCategoriesOpened: boolean;
  currentPage: number;
  setSearch: (value: string) => void;
  setViewMode: (value: ViewMode) => void;
  setSort: (value: SortOption) => void;
  setSelectedCategories: (values: AdCategory[]) => void;
  setOnlyNeedsRevision: (value: boolean) => void;
  toggleCategoriesOpened: () => void;
  setCurrentPage: (page: number) => void;
  resetFilters: () => void;
};

export const useAdsListStore = create<AdsListStore>((set) => ({
  search: '',
  viewMode: 'grid',
  sort: 'new_desc',
  selectedCategories: defaultCategories,
  onlyNeedsRevision: false,
  isCategoriesOpened: true,
  currentPage: 1,

  setSearch: (value) =>
    set({
      search: value,
      currentPage: 1,
    }),

  setViewMode: (value) => set({ viewMode: value }),
  setSort: (value) => set({ sort: value }),

  setSelectedCategories: (values) =>
    set({
      selectedCategories: values,
      currentPage: 1,
    }),

  setOnlyNeedsRevision: (value) =>
    set({
      onlyNeedsRevision: value,
      currentPage: 1,
    }),

  toggleCategoriesOpened: () =>
    set((state) => ({
      isCategoriesOpened: !state.isCategoriesOpened,
    })),

  setCurrentPage: (page) => set({ currentPage: page }),

  resetFilters: () =>
    set({
      selectedCategories: defaultCategories,
      onlyNeedsRevision: false,
      search: '',
      currentPage: 1,
    }),
}));
