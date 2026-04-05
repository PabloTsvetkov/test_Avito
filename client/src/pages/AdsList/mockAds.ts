import type { AdListItem } from './types';

export const categoryLabelMap = {
  auto: 'Авто',
  electronics: 'Электроника',
  real_estate: 'Недвижимость',
} as const;

export const adsMock: AdListItem[] = [
  { id: '1', title: 'Наушники', category: 'electronics', price: 2990, needsRevision: false },
  { id: '2', title: 'Volkswagen Polo', category: 'auto', price: 1100000, needsRevision: true },
  { id: '3', title: 'Студия, 25м²', category: 'real_estate', price: 1500000, needsRevision: false },
  { id: '4', title: '1-кк, 44м²', category: 'real_estate', price: 1900000, needsRevision: true },
  { id: '5', title: 'MacBook Pro 16"', category: 'electronics', price: 64000, needsRevision: true },
  { id: '6', title: 'Omoda C5', category: 'auto', price: 2900000, needsRevision: false },
  { id: '7', title: 'iPad Air 1, 2024 г.', category: 'electronics', price: 37000, needsRevision: false },
  { id: '8', title: 'MAJOR VI', category: 'electronics', price: 2000, needsRevision: false },
  { id: '9', title: 'Toyota Camry', category: 'auto', price: 390000, needsRevision: true },
  { id: '10', title: 'iPhone 17 Pro Max', category: 'electronics', price: 107000, needsRevision: false },
];
