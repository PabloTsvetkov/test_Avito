import type { ApiCategory } from '../api/types';

interface LlmPromptInput {
  category: ApiCategory;
  title: string;
  price: string;
  description: string;
  params: Record<string, string>;
}

function categoryLabel(category: ApiCategory) {
  if (category === 'electronics') {
    return 'Электроника';
  }

  if (category === 'auto') {
    return 'Авто';
  }

  return 'Недвижимость';
}

function paramsToText(params: Record<string, string>) {
  const rows = Object.entries(params)
    .filter(([, value]) => value.trim())
    .map(([key, value]) => `- ${key}: ${value}`);

  if (rows.length === 0) {
    return '- нет заполненных характеристик';
  }

  return rows.join('\n');
}

export function buildMarketPricePrompt(input: LlmPromptInput) {
  return `Ты помощник продавца на Avito. Отвечай только на русском языке.
Твоя задача: предложить рыночную цену по данным объявления.

Данные объявления:
Категория: ${categoryLabel(input.category)}
Название: ${input.title}
Текущая цена: ${input.price || 'не указана'}
Описание: ${input.description || 'не заполнено'}
Характеристики:
${paramsToText(input.params)}

Правила:
1) Не выдумывай факты, используй только переданные данные.
2) Учитывай состояние, бренд, модель и другие характеристики, если они есть.
3) Если данных мало, прямо напиши, что оценка примерная.

Формат ответа:
- Короткий заголовок (1 строка).
- 2-4 пункта с диапазонами цен в рублях и коротким пояснением.
- В конце обязательно отдельная строка:
Рекомендуемая цена: <целое число> рублей

Пример финальной строки: "Рекомендуемая цена: 120 000 рублей".`;
}

export function buildDescriptionPrompt(input: LlmPromptInput) {
  return `Ты помощник продавца на Avito.
Сгенерируй улучшенное описание объявления на русском языке.

Категория: ${categoryLabel(input.category)}
Название: ${input.title}
Текущая цена: ${input.price || 'не указана'}
Текущее описание: ${input.description || 'не заполнено'}
Характеристики:
${paramsToText(input.params)}

Требования:
- 4-7 предложений;
- простой и понятный стиль;
- не придумывай факты, которых нет в данных;
- без markdown и без заголовков, только финальный текст описания;
- не используй фразы "идеально для", "лучшее предложение", если этого нельзя доказать из данных.`;
}
