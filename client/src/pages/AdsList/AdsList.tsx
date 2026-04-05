import { useMemo } from 'react';
import { Alert, Center, Group, Loader } from '@mantine/core';
import { useItemsQuery } from '../../api/itemsQueries';
import type { ApiSortColumn, ApiSortDirection } from '../../api/types';
import AdsFiltersPanel from './components/AdsFiltersPanel/AdsFiltersPanel';
import AdsListHeader from './components/AdsListHeader/AdsListHeader';
import AdsListToolbar from './components/AdsListToolbar/AdsListToolbar';
import AdsResults from './components/AdsResults/AdsResults';
import type { AdCategory } from './types';
import { useAdsListStore } from './store/AdsListStore';
import s from './AdsList.module.css';

const ADS_PER_PAGE = 10;

const categoryFilterOptions: { value: AdCategory; label: string }[] = [
  { value: 'auto', label: 'Авто' },
  { value: 'electronics', label: 'Электроника' },
  { value: 'real_estate', label: 'Недвижимость' },
];

function AdsListPage() {
  const search = useAdsListStore((state) => state.search);
  const viewMode = useAdsListStore((state) => state.viewMode);
  const sort = useAdsListStore((state) => state.sort);
  const selectedCategories = useAdsListStore((state) => state.selectedCategories);
  const onlyNeedsRevision = useAdsListStore((state) => state.onlyNeedsRevision);
  const isCategoriesOpened = useAdsListStore((state) => state.isCategoriesOpened);
  const currentPage = useAdsListStore((state) => state.currentPage);
  const setSearch = useAdsListStore((state) => state.setSearch);
  const setViewMode = useAdsListStore((state) => state.setViewMode);
  const setSort = useAdsListStore((state) => state.setSort);
  const setSelectedCategories = useAdsListStore((state) => state.setSelectedCategories);
  const setOnlyNeedsRevision = useAdsListStore((state) => state.setOnlyNeedsRevision);
  const toggleCategoriesOpened = useAdsListStore((state) => state.toggleCategoriesOpened);
  const setCurrentPage = useAdsListStore((state) => state.setCurrentPage);
  const resetFilters = useAdsListStore((state) => state.resetFilters);

  const sortConfig = useMemo<{ sortColumn: ApiSortColumn; sortDirection: ApiSortDirection }>(() => {
    if (sort === 'title_asc') {
      return { sortColumn: 'title', sortDirection: 'asc' };
    }

    if (sort === 'title_desc') {
      return { sortColumn: 'title', sortDirection: 'desc' };
    }

    if (sort === 'new_asc') {
      return { sortColumn: 'createdAt', sortDirection: 'asc' };
    }

    if (sort === 'price_desc') {
      return { sortColumn: 'price', sortDirection: 'desc' };
    }

    if (sort === 'price_asc') {
      return { sortColumn: 'price', sortDirection: 'asc' };
    }

    return { sortColumn: 'createdAt', sortDirection: 'desc' };
  }, [sort]);

  const itemsQuery = useItemsQuery({
    q: search.trim() ? search.trim() : undefined,
    categories: selectedCategories,
    needsRevision: onlyNeedsRevision,
    limit: ADS_PER_PAGE,
    skip: (currentPage - 1) * ADS_PER_PAGE,
    sortColumn: sortConfig.sortColumn,
    sortDirection: sortConfig.sortDirection,
  });

  const totalCount = itemsQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / ADS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const ads = itemsQuery.data?.items ?? [];
  const isResetDisabled = selectedCategories.length === 0 && !onlyNeedsRevision;

  return (
    <div className={s.page}>
      <AdsListHeader totalCount={totalCount} />

      <AdsListToolbar
        searchValue={search}
        onSearchChange={setSearch}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        sortValue={sort}
        onSortChange={setSort}
      />

      <Group className={s.contentRow} align="stretch" wrap="nowrap">
        <AdsFiltersPanel
          categories={categoryFilterOptions}
          selectedCategories={selectedCategories}
          onCategoriesChange={(values) => setSelectedCategories(values as AdCategory[])}
          onlyNeedsRevision={onlyNeedsRevision}
          onOnlyNeedsRevisionChange={setOnlyNeedsRevision}
          isCategoriesOpened={isCategoriesOpened}
          onCategoriesToggle={toggleCategoriesOpened}
          onResetFilters={resetFilters}
          isResetDisabled={isResetDisabled}
        />

        <div className={s.results}>
          {itemsQuery.isLoading && (
            <Center className={s.statusBox}>
              <Loader />
            </Center>
          )}

          {itemsQuery.isError && (
            <Alert color="red" title="Не удалось загрузить объявления" className={s.statusBox}>
              {(itemsQuery.error as Error).message}
            </Alert>
          )}

          {!itemsQuery.isLoading && !itemsQuery.isError && (
            <AdsResults
              ads={ads}
              viewMode={viewMode}
              currentPage={safeCurrentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </Group>
    </div>
  );
}

export default AdsListPage;
