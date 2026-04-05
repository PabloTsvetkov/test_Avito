import { Button, Group, Text, Title } from '@mantine/core';
import { IconEdit } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import type { AdViewItem } from '../../types';
import s from './AdViewHeader.module.css';

interface AdViewHeaderProps {
  ad: AdViewItem;
}

const priceFormatter = new Intl.NumberFormat('ru-RU');

function formatDate(value: string) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

function AdViewHeader({ ad }: AdViewHeaderProps) {
  return (
    <div>
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <Title order={1} className={s.title}>
          {ad.title}
        </Title>
        <span className={s.price}>{priceFormatter.format(ad.price)} ₽</span>
      </Group>

      <Group justify="space-between" align="flex-start" wrap="nowrap" className={s.metaRow}>
        <Group gap="sm">
          <Button component={Link} to="/ads" variant="subtle" size="compact-sm">
            К списку
          </Button>
          <Button
            component={Link}
            to={`/ads/${ad.id}/edit`}
            unstyled
            classNames={{
              root: s.editButton,
              inner: s.editButtonInner,
              label: s.editButtonLabel,
              section: s.editButtonSection,
            }}
            rightSection={<IconEdit className={s.editIcon} size={16} aria-hidden />}
          >
            Редактировать
          </Button>
        </Group>

        <div className={s.datesBlock}>
          <Text className={s.dateText}>Опубликовано: {formatDate(ad.createdAt)}</Text>
          {ad.updatedAt && <Text className={s.dateText}>Отредактировано: {formatDate(ad.updatedAt)}</Text>}
        </div>
      </Group>
    </div>
  );
}

export default AdViewHeader;
