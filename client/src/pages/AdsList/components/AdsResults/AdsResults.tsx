import { Pagination, ScrollArea, Text } from '@mantine/core';
import AdCard from '../AdCard/AdCard';
import type { AdListItem, ViewMode } from '../../types';
import s from './AdsResults.module.css';

interface AdsResultsProps {
  ads: AdListItem[];
  viewMode: ViewMode;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function AdsResults({ ads, viewMode, currentPage, totalPages, onPageChange }: AdsResultsProps) {
  return (
    <div className={s.root}>
      <ScrollArea className={s.listScroll} type="auto">
        {ads.length === 0 ? (
          <div className={s.emptyState}>
            <Text c="dimmed">Ничего не найдено. Попробуйте изменить фильтры или поиск.</Text>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? s.grid : s.list}>
            {ads.map((ad) => (
              <AdCard key={ad.id} ad={ad} viewMode={viewMode} />
            ))}
          </div>
        )}
      </ScrollArea>

      {ads.length > 0 && (
        <Pagination value={currentPage} onChange={onPageChange} total={totalPages} className={s.pagination} />
      )}
    </div>
  );
}

export default AdsResults;
