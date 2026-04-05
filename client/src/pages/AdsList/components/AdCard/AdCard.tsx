import { Badge, Card, Stack, Text } from '@mantine/core';
import { IconPhoto } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { categoryLabelMap } from '../../mockAds';
import type { AdListItem, ViewMode } from '../../types';
import s from './AdCard.module.css';

interface AdCardProps {
  ad: AdListItem;
  viewMode: ViewMode;
}

const priceFormatter = new Intl.NumberFormat('ru-RU');

function AdCard({ ad, viewMode }: AdCardProps) {
  const isList = viewMode === 'list';

  return (
    <Card
      component={Link}
      to={`/ads/${ad.id}`}
      radius={16}
      p={0}
      className={isList ? s.cardList : s.cardGrid}
    >
      <div className={s.imagePlaceholder}>
        <IconPhoto size={48} color="var(--mantine-color-gray-5)" />
      </div>

      <Stack gap={4} className={s.content}>
        {isList ? (
          <Text className={s.categoryList}>{categoryLabelMap[ad.category]}</Text>
        ) : (
          <Badge variant="default" className={s.categoryBadge}>
            {categoryLabelMap[ad.category]}
          </Badge>
        )}

        <Text fw={600} className={s.title}>
          {ad.title}
        </Text>

        <Text fw={700} className={s.price}>
          {priceFormatter.format(ad.price)} ₽
        </Text>

        {ad.needsRevision && (
          <div className={s.revisionTag}>
            <span className={s.revisionDot} />
            <span className={s.revisionText}>Требует доработок</span>
          </div>
        )}
      </Stack>
    </Card>
  );
}

export default AdCard;
