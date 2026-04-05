import type { AdListItem } from '../pages/AdsList/types';
import type { AdSpec, AdViewItem } from '../pages/AdView/types';
import type { ApiDetailItem, ApiListItem, ApiCategory } from './types';

type ParamConfig = { key: string; label: string };

const paramsConfigMap: Record<ApiCategory, ParamConfig[]> = {
  auto: [
    { key: 'brand', label: 'Бренд' },
    { key: 'model', label: 'Модель' },
    { key: 'yearOfManufacture', label: 'Год выпуска' },
    { key: 'transmission', label: 'Трансмиссия' },
    { key: 'mileage', label: 'Пробег' },
    { key: 'enginePower', label: 'Мощность двигателя' },
  ],
  real_estate: [
    { key: 'type', label: 'Тип' },
    { key: 'address', label: 'Адрес' },
    { key: 'area', label: 'Площадь' },
    { key: 'floor', label: 'Этаж' },
  ],
  electronics: [
    { key: 'type', label: 'Тип' },
    { key: 'brand', label: 'Бренд' },
    { key: 'model', label: 'Модель' },
    { key: 'condition', label: 'Состояние' },
    { key: 'color', label: 'Цвет' },
  ],
};

const enumValueMap: Record<string, string> = {
  automatic: 'Автомат',
  manual: 'Механика',
  flat: 'Квартира',
  house: 'Дом',
  room: 'Комната',
  phone: 'Телефон',
  laptop: 'Ноутбук',
  misc: 'Другое',
  new: 'Новый',
  used: 'Б/У',
};

function isEmptyValue(value: unknown) {
  return value === undefined || value === null || (typeof value === 'string' && value.trim() === '');
}

function formatParamValue(value: unknown) {
  if (typeof value === 'number') {
    return String(value);
  }

  if (typeof value === 'string') {
    return enumValueMap[value] ?? value;
  }

  return '';
}

function buildSpecs(item: ApiDetailItem): AdSpec[] {
  const config = paramsConfigMap[item.category];
  const params = item.params as Record<string, unknown>;

  return config
    .filter(({ key }) => !isEmptyValue(params[key]))
    .map(({ key, label }) => ({
      label,
      value: formatParamValue(params[key]),
    }));
}

function buildMissingFields(item: ApiDetailItem): string[] {
  const config = paramsConfigMap[item.category];
  const params = item.params as Record<string, unknown>;
  const missing = config.filter(({ key }) => isEmptyValue(params[key])).map(({ label }) => label);

  if (isEmptyValue(item.description)) {
    missing.unshift('Описание');
  }

  return missing;
}

export function mapApiListItemToAdListItem(item: ApiListItem): AdListItem {
  return {
    id: String(item.id),
    category: item.category,
    title: item.title,
    price: item.price ?? 0,
    needsRevision: item.needsRevision,
  };
}

export function mapApiDetailItemToAdViewItem(item: ApiDetailItem): AdViewItem {
  return {
    id: String(item.id),
    title: item.title,
    price: item.price ?? 0,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
    description: item.description,
    photos: [],
    specs: buildSpecs(item),
    missingFields: buildMissingFields(item),
  };
}
