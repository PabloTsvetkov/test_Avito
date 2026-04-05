import { Stack, Text, Title } from '@mantine/core';
import s from './AdsListHeader.module.css';

interface AdsListHeaderProps {
  totalCount: number;
}

function AdsListHeader({ totalCount }: AdsListHeaderProps) {
  return (
    <Stack gap={2} className={s.root}>
      <Title order={1} className={s.title}>
        Мои объявления
      </Title>
      <Text className={s.subtitle}>{totalCount} объявлений</Text>
    </Stack>
  );
}

export default AdsListHeader;
