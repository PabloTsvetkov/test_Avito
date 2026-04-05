import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import {
  Alert,
  Button,
  Center,
  Group,
  Loader,
  Popover,
  Select,
  Stack,
  Text,
  TextInput,
  Textarea,
} from '@mantine/core';
import { IconBulb, IconChevronDown } from '@tabler/icons-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { generateWithLlm } from '../../api/llmApi';
import { useItemRawQuery, useUpdateItemMutation } from '../../api/itemsQueries';
import type { ApiCategory, ApiDetailItem, UpdateItemPayload } from '../../api/types';
import { buildDescriptionPrompt, buildMarketPricePrompt } from '../../llm/prompts';
import AdEditField from './components/AdEditField/AdEditField';
import { showSaveErrorNotification, showSaveSuccessNotification } from './saveNotifications';
import fc from '../../styles/formControls.module.css';
import s from './AdEdit.module.css';

type FormState = {
  category: ApiCategory;
  title: string;
  price: string;
  description: string;
  params: Record<string, string>;
};

type LlmRequestState = {
  requested: boolean;
  loading: boolean;
  opened: boolean;
  text: string;
  error: string;
};

type SelectOption = {
  value: string;
  label: string;
};

type SpecField = {
  key: string;
  label: string;
  selectData?: SelectOption[];
  required?: boolean;
};

interface FormSelectProps {
  value: string;
  onChange: (value: string) => void;
  data: SelectOption[];
  placeholder?: string;
  warning?: boolean;
  disabled?: boolean;
}

const AD_EDIT_DRAFT_PREFIX = 'ad-edit-draft';

function getInputChangeValue(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
  const el = event.currentTarget ?? event.target;
  return el ? el.value : '';
}

const categoryOptions: SelectOption[] = [
  { value: 'electronics', label: 'Электроника' },
  { value: 'auto', label: 'Авто' },
  { value: 'real_estate', label: 'Недвижимость' },
];

const specsByCategory: Record<ApiCategory, SpecField[]> = {
  electronics: [
    {
      key: 'type',
      label: 'Тип',
      selectData: [
        { value: 'phone', label: 'Телефон' },
        { value: 'laptop', label: 'Ноутбук' },
        { value: 'misc', label: 'Другое' },
      ],
    },
    { key: 'brand', label: 'Бренд' },
    { key: 'model', label: 'Модель' },
    { key: 'color', label: 'Цвет' },
    {
      key: 'condition',
      label: 'Состояние',
      selectData: [
        { value: 'new', label: 'Новый' },
        { value: 'used', label: 'Б/У' },
      ],
    },
  ],
  auto: [
    { key: 'brand', label: 'Бренд' },
    { key: 'model', label: 'Модель' },
    { key: 'yearOfManufacture', label: 'Год выпуска' },
    {
      key: 'transmission',
      label: 'Трансмиссия',
      selectData: [
        { value: 'automatic', label: 'Автомат' },
        { value: 'manual', label: 'Механика' },
      ],
    },
    { key: 'mileage', label: 'Пробег' },
    { key: 'enginePower', label: 'Мощность двигателя' },
  ],
  real_estate: [
    {
      key: 'type',
      label: 'Тип',
      selectData: [
        { value: 'flat', label: 'Квартира' },
        { value: 'house', label: 'Дом' },
        { value: 'room', label: 'Комната' },
      ],
    },
    { key: 'address', label: 'Адрес' },
    { key: 'area', label: 'Площадь' },
    { key: 'floor', label: 'Этаж' },
  ],
};

function parseNumber(value: string) {
  const normalized = value.replace(',', '.').trim();
  if (!normalized) {
    return undefined;
  }
  const parsed = Number(normalized);
  return Number.isNaN(parsed) ? undefined : parsed;
}

function extractRecommendedPriceValue(text: string) {
  const matches = text.match(/(?:\d{1,3}(?:\s\d{3})+|\d{4,})/g);
  if (!matches || matches.length === 0) {
    return undefined;
  }

  const parsedValues = matches
    .map((value) => Number(value.replace(/\s+/g, '')))
    .filter((value) => !Number.isNaN(value));

  if (parsedValues.length === 0) {
    return undefined;
  }

  return parsedValues[parsedValues.length - 1];
}

function getDraftKey(id: string) {
  return `${AD_EDIT_DRAFT_PREFIX}:${id}`;
}

function readDraft(id: string) {
  try {
    const raw = localStorage.getItem(getDraftKey(id));
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as FormState;
    if (!parsed || typeof parsed !== 'object') {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

function writeDraft(id: string, form: FormState) {
  try {
    localStorage.setItem(getDraftKey(id), JSON.stringify(form));
  } catch {
    // Ignore localStorage write errors (private mode, storage limits, etc.)
  }
}

function clearDraft(id: string) {
  try {
    localStorage.removeItem(getDraftKey(id));
  } catch {
    // Ignore localStorage remove errors to avoid blocking navigation.
  }
}

function buildFormStateFromItem(item: ApiDetailItem): FormState {
  const rawParams = item.params as Record<string, string | number | undefined>;
  const normalizedParams: Record<string, string> = {};

  Object.keys(rawParams).forEach((key) => {
    const value = rawParams[key];
    normalizedParams[key] = value === undefined || value === null ? '' : String(value);
  });

  return {
    category: item.category,
    title: item.title ?? '',
    price: item.price === null || item.price === undefined ? '' : String(item.price),
    description: item.description ?? '',
    params: normalizedParams,
  };
}

function serverPlaceholder(current: string, server: string): string | undefined {
  return current.trim() === '' && server !== '' ? server : undefined;
}

function selectServerPlaceholder(
  current: string,
  serverValue: string,
  data: SelectOption[],
  fallbackLabel: string,
): string {
  if (current.trim() !== '') {
    return fallbackLabel;
  }
  if (!serverValue.trim()) {
    return fallbackLabel;
  }
  const label = data.find((o) => o.value === serverValue)?.label;
  return label ?? serverValue;
}

function FormSelect({
  value,
  onChange,
  data,
  placeholder,
  warning = false,
  disabled = false,
}: FormSelectProps) {
  const [opened, setOpened] = useState(false);

  return (
    <Select
      value={value || null}
      onChange={(nextValue) => onChange(nextValue ?? '')}
      data={data}
      allowDeselect={false}
      placeholder={placeholder}
      disabled={disabled}
      rightSection={
        <IconChevronDown size={16} className={`${fc.chevron} ${opened ? fc.chevronOpened : ''}`} />
      }
      onDropdownOpen={() => setOpened(true)}
      onDropdownClose={() => setOpened(false)}
      classNames={{
        wrapper: fc.controlWrapper,
        input: `${fc.textInput} ${warning ? fc.warningInput : ''}`,
        section: fc.selectSection,
        dropdown: fc.selectDropdown,
        option: fc.selectOption,
      }}
    />
  );
}

function AdEditPage() {
  const { id } = useParams();
  const itemQuery = useItemRawQuery(id);

  if (itemQuery.isLoading) {
    return (
      <Center h={240}>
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

  if (!itemQuery.data || !id) {
    return (
      <Stack gap="sm">
        <Text>Объявление не найдено</Text>
        <Text component={Link} to="/ads">
          Вернуться к списку
        </Text>
      </Stack>
    );
  }

  return <AdEditForm key={id} id={id} item={itemQuery.data} />;
}

interface AdEditFormProps {
  id: string;
  item: ApiDetailItem;
}

function AdEditForm({ id, item }: AdEditFormProps) {
  const navigate = useNavigate();
  const updateMutation = useUpdateItemMutation();
  const [titleTouched, setTitleTouched] = useState(false);
  const [priceTouched, setPriceTouched] = useState(false);
  const [priceLlmState, setPriceLlmState] = useState<LlmRequestState>({
    requested: false,
    loading: false,
    opened: false,
    text: '',
    error: '',
  });
  const [descriptionLlmState, setDescriptionLlmState] = useState<LlmRequestState>({
    requested: false,
    loading: false,
    opened: false,
    text: '',
    error: '',
  });
  const [form, setForm] = useState<FormState>(() => {
    const formFromServer = buildFormStateFromItem(item);
    const draft = readDraft(id);
    return draft ?? formFromServer;
  });

  const serverForm = useMemo(() => buildFormStateFromItem(item), [item]);

  useEffect(() => {
    writeDraft(id, form);
  }, [form, id]);

  const currentSpecs = useMemo(() => specsByCategory[form.category], [form.category]);
  const parsedPrice = parseNumber(form.price);
  const hasRequiredErrors = !form.title.trim() || parsedPrice === undefined || parsedPrice <= 0;
  const descriptionCount = form.description.length;
  const titleHasError = titleTouched && !form.title.trim();
  const priceHasError = priceTouched && (parsedPrice === undefined || parsedPrice <= 0);

  const warningFields = useMemo(() => {
    const fields = new Set<string>();
    currentSpecs.forEach((field) => {
      if (!form.params[field.key]?.trim()) {
        fields.add(field.key);
      }
    });
    return fields;
  }, [currentSpecs, form.params]);

  const setParam = (key: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      params: {
        ...prev.params,
        [key]: value,
      },
    }));
  };

  const requestPriceAdvice = async () => {
    setPriceLlmState((prev) => ({
      ...prev,
      requested: true,
      loading: true,
      opened: false,
      error: '',
    }));

    try {
      const prompt = buildMarketPricePrompt(form);
      const responseText = await generateWithLlm(prompt);

      setPriceLlmState({
        requested: true,
        loading: false,
        opened: true,
        text: responseText,
        error: '',
      });
    } catch (error) {
      setPriceLlmState({
        requested: true,
        loading: false,
        opened: true,
        text: '',
        error: error instanceof Error ? error.message : 'Не удалось получить ответ AI',
      });
    }
  };

  const requestDescriptionAdvice = async () => {
    setDescriptionLlmState((prev) => ({
      ...prev,
      requested: true,
      loading: true,
      opened: false,
      error: '',
    }));

    try {
      const prompt = buildDescriptionPrompt(form);
      const responseText = await generateWithLlm(prompt);

      setDescriptionLlmState({
        requested: true,
        loading: false,
        opened: true,
        text: responseText,
        error: '',
      });
    } catch (error) {
      setDescriptionLlmState({
        requested: true,
        loading: false,
        opened: true,
        text: '',
        error: error instanceof Error ? error.message : 'Не удалось получить ответ AI',
      });
    }
  };

  const handleSave = () => {
    setTitleTouched(true);
    setPriceTouched(true);

    if (hasRequiredErrors) {
      return;
    }

    const payloadParams: Record<string, string | number> = {};

    currentSpecs.forEach((field) => {
      const rawValue = form.params[field.key]?.trim();
      if (!rawValue) {
        return;
      }

      if (['yearOfManufacture', 'mileage', 'enginePower', 'area', 'floor'].includes(field.key)) {
        const parsed = parseNumber(rawValue);
        if (parsed !== undefined) {
          payloadParams[field.key] = parsed;
        }
        return;
      }

      payloadParams[field.key] = rawValue;
    });

    if (parsedPrice === undefined || parsedPrice <= 0) {
      return;
    }

    const payload: UpdateItemPayload = {
      category: form.category,
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      price: parsedPrice,
      params: payloadParams,
    };

    updateMutation.mutate(
      { id, payload },
      {
        onSuccess: () => {
          showSaveSuccessNotification();
          clearDraft(id);
          setTimeout(() => navigate(`/ads/${id}`), 700);
        },
        onError: (error) => {
          showSaveErrorNotification(error);
        },
      },
    );
  };

  const priceButtonText = priceLlmState.loading
    ? 'Запрашиваем...'
    : priceLlmState.requested
      ? 'Повторить запрос'
      : 'Узнать рыночную цену';

  const descriptionButtonText = descriptionLlmState.loading
    ? 'Запрашиваем...'
    : descriptionLlmState.requested
      ? 'Повторить запрос'
      : form.description.trim()
        ? 'Улучшить описание'
        : 'Придумать описание';

  return (
    <div className={s.page}>
      <h1 className={s.pageTitle}>Редактирование объявления</h1>

      <AdEditField label="Категория" required className={s.field}>
        <FormSelect
          value={form.category}
          onChange={(value) => {
            if (value) {
              setForm((prev) => ({ ...prev, category: value as ApiCategory }));
            }
          }}
          data={categoryOptions}
          disabled
        />
      </AdEditField>

      <div className={s.divider} role="separator" aria-hidden />

      <AdEditField
        label="Название"
        required
        clearable
        canClear={Boolean(form.title)}
        onClear={() => setForm((prev) => ({ ...prev, title: '' }))}
        showError={titleHasError}
        errorText="Название должно быть заполнено"
        className={s.titleField}
      >
        <TextInput
          value={form.title}
          onChange={(event) => setForm((prev) => ({ ...prev, title: getInputChangeValue(event) }))}
          onBlur={() => setTitleTouched(true)}
          placeholder={serverPlaceholder(form.title, serverForm.title)}
          classNames={{
            wrapper: fc.controlWrapper,
            input: `${fc.textInput} ${fc.textInputWithClear} ${titleHasError ? fc.errorInput : ''}`,
          }}
        />
      </AdEditField>

      <div className={s.divider} role="separator" aria-hidden />

      <Group className={s.priceRow} align="stretch" wrap="nowrap">
        <div className={s.priceField}>
          <AdEditField
            label="Цена"
            required
            clearable
            canClear={Boolean(form.price)}
            onClear={() => setForm((prev) => ({ ...prev, price: '' }))}
            showError={priceHasError}
            errorText="Цена должна быть числом больше 0"
          >
            <TextInput
              value={form.price}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, price: getInputChangeValue(event) }))
              }
              onBlur={() => setPriceTouched(true)}
              placeholder={serverPlaceholder(form.price, serverForm.price)}
              classNames={{
                wrapper: fc.controlWrapper,
                input: `${fc.textInput} ${fc.textInputWithClear} ${priceHasError ? fc.errorInput : ''}`,
              }}
            />
          </AdEditField>
        </div>

        <div className={s.priceAiWrap}>
          <div className={s.priceAiInner}>
            <Popover
              opened={priceLlmState.opened}
              onChange={(opened) => setPriceLlmState((prev) => ({ ...prev, opened }))}
              position="top-start"
              width={390}
              shadow="md"
              offset={10}
            >
              <Popover.Target>
                <Button
                  variant="default"
                  leftSection={
                    priceLlmState.loading ? (
                      <Loader size={16} type="oval" color="currentColor" />
                    ) : (
                      <IconBulb size={16} />
                    )
                  }
                  className={s.aiButton}
                  disabled={priceLlmState.loading}
                  onClick={requestPriceAdvice}
                >
                  {priceButtonText}
                </Button>
              </Popover.Target>

              <Popover.Dropdown className={s.llmDropdown}>
                {priceLlmState.error ? (
                  <div>
                    <Text className={s.llmTitleError}>Не удалось получить ответ AI</Text>
                    <Text className={s.llmText}>{priceLlmState.error}</Text>
                    <Group className={s.popupButtons}>
                      <Button
                        size="compact-sm"
                        variant="default"
                        onClick={() => setPriceLlmState((prev) => ({ ...prev, opened: false }))}
                      >
                        Закрыть
                      </Button>
                    </Group>
                  </div>
                ) : (
                  <div>
                    <Text className={s.llmTitle}>Ответ AI:</Text>
                    <Text className={s.llmText}>{priceLlmState.text}</Text>
                    <Group className={s.popupButtons}>
                      <Button
                        size="compact-sm"
                        onClick={() => {
                          const priceValue = extractRecommendedPriceValue(priceLlmState.text);
                          if (priceValue !== undefined) {
                            setForm((prev) => ({ ...prev, price: String(priceValue) }));
                          }
                          setPriceLlmState((prev) => ({ ...prev, opened: false }));
                        }}
                      >
                        Применить
                      </Button>
                      <Button
                        size="compact-sm"
                        variant="default"
                        onClick={() => setPriceLlmState((prev) => ({ ...prev, opened: false }))}
                      >
                        Закрыть
                      </Button>
                    </Group>
                  </div>
                )}
              </Popover.Dropdown>
            </Popover>
          </div>
        </div>
      </Group>

      <div className={s.divider} role="separator" aria-hidden />

      <h2 className={s.sectionTitle}>Характеристики</h2>

      <Stack gap="sm" className={s.specsList}>
        {currentSpecs.map((field) => (
          <AdEditField
            key={field.key}
            label={field.label}
            labelVariant="compact"
            required={Boolean(field.required)}
            clearable={!field.selectData}
            canClear={Boolean(form.params[field.key])}
            onClear={() => setParam(field.key, '')}
            className={s.field}
          >
            {field.selectData ? (
              <FormSelect
                value={form.params[field.key] ?? ''}
                onChange={(value) => setParam(field.key, value)}
                data={field.selectData}
                placeholder={selectServerPlaceholder(
                  form.params[field.key] ?? '',
                  serverForm.params[field.key] ?? '',
                  field.selectData,
                  field.label,
                )}
                warning={warningFields.has(field.key)}
              />
            ) : (
              <TextInput
                value={form.params[field.key] ?? ''}
                onChange={(event) => setParam(field.key, getInputChangeValue(event))}
                placeholder={
                  serverPlaceholder(form.params[field.key] ?? '', serverForm.params[field.key] ?? '') ??
                  field.label
                }
                classNames={{
                  wrapper: fc.controlWrapper,
                  input: `${fc.textInput} ${fc.textInputWithClear} ${warningFields.has(field.key) ? fc.warningInput : ''}`,
                }}
              />
            )}
          </AdEditField>
        ))}
      </Stack>

      <div className={s.divider} role="separator" aria-hidden />

      <h2 className={s.sectionTitle}>Описание</h2>

      <div className={s.descriptionWrap}>
        <Textarea
          value={form.description}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, description: getInputChangeValue(event) }))
          }
          placeholder={serverPlaceholder(form.description, serverForm.description)}
          autosize
          minRows={2}
          maxRows={3}
          maxLength={1000}
          classNames={{ root: fc.controlWrapperWide, input: fc.descriptionInput }}
        />
      </div>

      <Group className={s.descriptionActions} align="center">
        <Popover
          opened={descriptionLlmState.opened}
          onChange={(opened) => setDescriptionLlmState((prev) => ({ ...prev, opened }))}
          position="top-start"
          width={390}
          shadow="md"
          offset={10}
        >
          <Popover.Target>
            <Button
              variant="default"
              leftSection={
                descriptionLlmState.loading ? (
                  <Loader size={16} type="oval" color="currentColor" />
                ) : (
                  <IconBulb size={16} />
                )
              }
              className={s.aiButton}
              disabled={descriptionLlmState.loading}
              onClick={requestDescriptionAdvice}
            >
              {descriptionButtonText}
            </Button>
          </Popover.Target>

          <Popover.Dropdown className={s.llmDropdown}>
            {descriptionLlmState.error ? (
              <div>
                <Text className={s.llmTitleError}>Не удалось получить ответ AI</Text>
                <Text className={s.llmText}>{descriptionLlmState.error}</Text>
                <Group className={s.popupButtons}>
                  <Button
                    size="compact-sm"
                    variant="default"
                    onClick={() => setDescriptionLlmState((prev) => ({ ...prev, opened: false }))}
                  >
                    Закрыть
                  </Button>
                </Group>
              </div>
            ) : (
              <div>
                <Text className={s.llmTitle}>Ответ AI:</Text>
                <Text className={s.llmText}>{descriptionLlmState.text}</Text>
                <Group className={s.popupButtons}>
                  <Button
                    size="compact-sm"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, description: descriptionLlmState.text }));
                      setDescriptionLlmState((prev) => ({ ...prev, opened: false }));
                    }}
                  >
                    Применить
                  </Button>
                  <Button
                    size="compact-sm"
                    variant="default"
                    onClick={() => setDescriptionLlmState((prev) => ({ ...prev, opened: false }))}
                  >
                    Закрыть
                  </Button>
                </Group>
              </div>
            )}
          </Popover.Dropdown>
        </Popover>

        <Text className={s.counter}>{descriptionCount} / 1000</Text>
      </Group>

      <Group gap="sm" className={s.actions}>
        <Button
          className={s.saveButton}
          onClick={handleSave}
          loading={updateMutation.isPending}
          disabled={hasRequiredErrors}
        >
          Сохранить
        </Button>
        <Button
          component={Link}
          to={`/ads/${id}`}
          className={s.cancelButton}
          onClick={() => {
            clearDraft(id);
          }}
        >
          Отменить
        </Button>
      </Group>
    </div>
  );
}

export default AdEditPage;
