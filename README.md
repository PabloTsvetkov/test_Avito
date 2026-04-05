# Тестовое Avito

Личный кабинет продавца с AI-ассистентом:
- `/ads` — список объявлений;
- `/ads/:id` — просмотр объявления;
- `/ads/:id/edit` — редактирование и AI-подсказки.

## Стек

- React 19 + TypeScript
- React Router
- TanStack Query
- Zustand
- Mantine UI
- Axios

## Что нужно создать и запустить, чтобы все работало

### 1) Установить зависимости

В отдельных терминалах:

```bash
# терминал 1
cd server
npm install

# терминал 2
cd client
npm install
```

### 2) Запустить backend

```bash
cd server
npm start
```

Сервер по умолчанию работает на `http://localhost:8080`.

### 3) Создать `.env` для клиента

В папке `client`:

```bash
cp .env.example .env
```

Проверить значения в `client/.env`:

```env
VITE_API_URL=http://localhost:8080
VITE_OLLAMA_URL=http://localhost:11434
```

### 4) Запустить frontend

```bash
cd client
npm run dev
```

Клиент откроется на `http://localhost:5173`.

### 5) Запустить Ollama для AI-функций

1. Установить [Ollama](https://ollama.com/)
2. Загрузить модель:

```bash
ollama pull llama3
```

3. Убедиться, что Ollama запущена:

```bash
ollama serve
```

4. Используемый endpoint в приложении:

```text
POST http://localhost:11434/api/generate
```

## Скрипты

### Client (`client/package.json`)
- `npm run dev` — запуск в dev-режиме
- `npm run build` — production-сборка
- `npm run preview` — предпросмотр сборки
- `npm run lint` — ESLint
- `npm run format` — Prettier для `src`

## Доработки сервера

1. работа с ID:
   - `GET /items` в каждом элементе списка возвращает `id` (нужно для переходов на `/ads/:id` и `/ads/:id/edit`);

2. Сортировка по цене (не на клиенте потому что все равно уже пришлось менять сервер):
   - сортировка по цене через `sortColumn=price&sortDirection=asc|desc`;

## по ТЗ

требования ТЗ закрыты:
- страницы `/ads`, `/ads/:id`, `/ads/:id/edit` есть;
- загрузка/ошибки обрабатываются на страницах;
- список: поиск, фильтры, сортировка, пагинация по 10;
- просмотр: основные данные + блок недостающих полей;
- редактирование: динамические поля, сохранение через `PUT`, кнопка отмены, draft в `localStorage`;
- AI-функции для описания и рыночной цены реализованы через LLM API;
- есть README с инструкцией запуска.

Дополнительно реализовано:
- переключение layout (grid/list);
- темная тема с сохранением выбора.
