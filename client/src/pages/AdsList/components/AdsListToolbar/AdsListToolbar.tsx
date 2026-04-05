import { ActionIcon, Group, SegmentedControl, Select, TextInput } from '@mantine/core';
import { IconLayoutGrid, IconList, IconSearch } from '@tabler/icons-react';
import type { SortOption, ViewMode } from '../../types';
import s from './AdsListToolbar.module.css';

interface AdsListToolbarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (value: ViewMode) => void;
  sortValue: SortOption;
  onSortChange: (value: SortOption) => void;
}

function AdsListToolbar({
  searchValue,
  onSearchChange,
  viewMode,
  onViewModeChange,
  sortValue,
  onSortChange,
}: AdsListToolbarProps) {
  return (
    <Group className={s.root} wrap="nowrap">
      <TextInput
        value={searchValue}
        onChange={(event) => onSearchChange(event.currentTarget.value)}
        placeholder="Поиск по названию"
        rightSection={
          <ActionIcon variant="subtle" color="gray">
            <IconSearch size={16} />
          </ActionIcon>
        }
        className={s.search}
      />

      <SegmentedControl
        value={viewMode}
        onChange={(value) => onViewModeChange(value as ViewMode)}
        data={[
          {
            value: 'grid',
            label: <IconLayoutGrid size={16} />,
          },
          {
            value: 'list',
            label: <IconList size={16} />,
          },
        ]}
        className={s.layoutSwitch}
        styles={{
          root: {
            background: 'var(--mantine-color-gray-0)',
            border: '1px solid var(--mantine-color-gray-3)',
          },
        }}
      />

      <Select
        value={sortValue}
        onChange={(value) => onSortChange((value as SortOption) ?? 'new_desc')}
        data={[
          { value: 'title_asc', label: 'По названию (А-Я)' },
          { value: 'title_desc', label: 'По названию (Я-А)' },
          { value: 'new_desc', label: 'По новизне (сначала новые)' },
          { value: 'new_asc', label: 'По новизне (сначала старые)' },
          { value: 'price_desc', label: 'По цене (сначала дорогие)' },
          { value: 'price_asc', label: 'По цене (сначала дешевые)' },
        ]}
        allowDeselect={false}
        className={s.sort}
      />
    </Group>
  );
}

export default AdsListToolbar;
