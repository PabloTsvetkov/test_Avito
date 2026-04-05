import type { AdViewItem } from './types';

export const adViewMock: AdViewItem[] = [
  {
    id: '5',
    title: 'MacBook Pro 16"',
    price: 64000,
    createdAt: '2026-03-10T23:39:00',
    updatedAt: '2026-03-10T23:12:00',
    description:
      'Продаю свой MacBook Pro 16" (2021) на чипе M1 Pro.\nСостояние отличное, работал бережно. Мощности хватает на весь монтаж и код.',
    photos: ['Главное фото', 'Фото 2', 'Фото 3', 'Фото 4', 'Фото 5'],
    specs: [
      { label: 'Тип', value: 'Ноутбук' },
      { label: 'Бренд', value: 'Apple' },
      { label: 'Модель', value: 'M1 Pro' },
    ],
    missingFields: ['Цвет', 'Состояние'],
  },
  {
    id: '10',
    title: 'iPhone 17 Pro Max',
    price: 107000,
    createdAt: '2026-03-02T14:10:00',
    description: '',
    photos: [],
    specs: [
      { label: 'Тип', value: 'Телефон' },
      { label: 'Бренд', value: 'Apple' },
      { label: 'Модель', value: '17 Pro Max' },
      { label: 'Цвет', value: 'Серый' },
      { label: 'Состояние', value: 'Б/У' },
    ],
    missingFields: [],
  },
];
