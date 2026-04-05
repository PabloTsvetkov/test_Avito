import { Button, Card, Checkbox, Divider, Group, Stack, Switch, Text, UnstyledButton } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';
import s from './AdsFiltersPanel.module.css';

interface CategoryFilterItem {
  value: string;
  label: string;
}

interface AdsFiltersPanelProps {
  categories: CategoryFilterItem[];
  selectedCategories: string[];
  onCategoriesChange: (values: string[]) => void;
  onlyNeedsRevision: boolean;
  onOnlyNeedsRevisionChange: (value: boolean) => void;
  isCategoriesOpened: boolean;
  onCategoriesToggle: () => void;
  onResetFilters: () => void;
  isResetDisabled: boolean;
}

function AdsFiltersPanel({
  categories,
  selectedCategories,
  onCategoriesChange,
  onlyNeedsRevision,
  onOnlyNeedsRevisionChange,
  isCategoriesOpened,
  onCategoriesToggle,
  onResetFilters,
  isResetDisabled,
}: AdsFiltersPanelProps) {
  return (
    <div className={s.root}>
      <Card radius={16} shadow="xs" p="md" className={s.panelCard}>
        <Stack gap="sm">
          <Text fw={700} size="xl">
            Фильтры
          </Text>

          <UnstyledButton onClick={onCategoriesToggle} className={s.sectionHeaderButton}>
            <Group justify="space-between" wrap="nowrap">
              <Text fw={600}>Категория</Text>
              <IconChevronDown size={18} className={`${s.chevron} ${isCategoriesOpened ? s.chevronOpened : ''}`} />
            </Group>
          </UnstyledButton>

          {isCategoriesOpened && (
            <Checkbox.Group value={selectedCategories} onChange={onCategoriesChange}>
              <Stack gap={8}>
                {categories.map((category) => (
                  <Checkbox key={category.value} value={category.value} label={category.label} />
                ))}
              </Stack>
            </Checkbox.Group>
          )}

          <Divider className={s.divider} />

          <Group justify="space-between" align="center" wrap="nowrap">
            <Text fw={700} className={s.revisionLabel}>
              Только требующие доработок
            </Text>
            <Switch
              checked={onlyNeedsRevision}
              onChange={(event) => onOnlyNeedsRevisionChange(event.currentTarget.checked)}
            />
          </Group>
        </Stack>
      </Card>

      <Button variant="filled" onClick={onResetFilters} className={s.resetButton} disabled={isResetDisabled}>
        Сбросить фильтры
      </Button>
    </div>
  );
}

export default AdsFiltersPanel;
