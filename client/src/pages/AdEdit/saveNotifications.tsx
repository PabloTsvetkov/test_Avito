import { notifications } from '@mantine/notifications';
import { IconCheck, IconX } from '@tabler/icons-react';

function successIcon() {
  return (
    <span
      style={{
        width: 28,
        height: 28,
        borderRadius: '50%',
        background: '#52c41a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <IconCheck size={16} color="white" stroke={2.5} />
    </span>
  );
}

function errorIcon() {
  return (
    <span
      style={{
        width: 28,
        height: 28,
        borderRadius: '50%',
        background: '#ff4d4f',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <IconX size={16} color="white" stroke={2.5} />
    </span>
  );
}

export function showSaveSuccessNotification() {
  notifications.show({
    title: 'Изменения сохранены',
    message: '',
    position: 'top-right',
    icon: successIcon(),
    withCloseButton: true,
    autoClose: 4000,
    styles: {
      root: {
        backgroundColor: 'var(--ui-success-bg)',
        border: '1px solid var(--ui-success-border)',
        borderRadius: 4,
        padding: '12px 14px',
      },
      title: {
        color: 'var(--ui-notification-text)',
        fontWeight: 600,
        fontSize: 14,
        lineHeight: 1.4,
      },
    },
  });
}

const SAVE_ERROR_HINT =
  'Не удалось сохранить изменения. Попробуйте еще раз.';

export function showSaveErrorNotification(error: unknown) {
  const detail = error instanceof Error && error.message.trim() ? error.message.trim() : '';
  const message = detail ? `${SAVE_ERROR_HINT}\n\n${detail}` : SAVE_ERROR_HINT;

  notifications.show({
    title: 'Ошибка сохранения',
    message,
    position: 'top-right',
    icon: errorIcon(),
    withCloseButton: true,
    autoClose: 8000,
    styles: {
      root: {
        backgroundColor: 'var(--ui-error-bg)',
        border: '1px solid var(--ui-error-border)',
        borderRadius: 4,
        padding: '12px 14px',
      },
      title: {
        color: 'var(--ui-notification-text)',
        fontWeight: 600,
        fontSize: 14,
        lineHeight: 1.4,
      },
      description: {
        color: 'var(--ui-notification-text)',
        fontSize: 14,
        lineHeight: 1.45,
        marginTop: 4,
      },
    },
  });
}
