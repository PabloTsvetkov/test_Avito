import { Alert, Center, Divider, Group, Loader, Text } from '@mantine/core';
import { Link, useParams } from 'react-router-dom';
import { useItemQuery } from '../../api/itemsQueries';
import AdDescription from './components/AdDescription/AdDescription';
import AdInfo from './components/AdInfo/AdInfo';
import AdPhotos from './components/AdPhotos/AdPhotos';
import AdViewHeader from './components/AdViewHeader/AdViewHeader';
import s from './AdView.module.css';

function AdViewPage() {
  const { id } = useParams();
  const itemQuery = useItemQuery(id);

  if (itemQuery.isLoading) {
    return (
      <Center className={s.statusBox}>
        <Loader />
      </Center>
    );
  }

  if (itemQuery.isError) {
    return (
      <Alert color="red" title="Не удалось загрузить объявление">
        {(itemQuery.error as Error).message}
      </Alert>
    );
  }

  const ad = itemQuery.data;

  if (!ad) {
    return (
      <div>
        <Text mb="md">Объявление не найдено</Text>
        <Text component={Link} to="/ads">
          Вернуться к списку
        </Text>
      </div>
    );
  }

  return (
    <div className={s.page}>
      <AdViewHeader ad={ad} />

      <Divider className={s.divider} />

      <Group align="flex-start" wrap="nowrap" className={s.topContent}>
        <AdPhotos photos={ad.photos} />
        <AdInfo specs={ad.specs} missingFields={ad.missingFields} />
      </Group>

      <AdDescription description={ad.description} />
    </div>
  );
}

export default AdViewPage;
