import { Text, Title } from '@mantine/core';
import s from './AdDescription.module.css';

interface AdDescriptionProps {
  description?: string;
}

function AdDescription({ description }: AdDescriptionProps) {
  const hasDescription = Boolean(description?.trim());

  return (
    <div className={s.root}>
      <Title order={2} className={s.title}>
        Описание
      </Title>
      <Text className={s.text}>{hasDescription ? description : 'Описание не заполнено'}</Text>
    </div>
  );
}

export default AdDescription;
