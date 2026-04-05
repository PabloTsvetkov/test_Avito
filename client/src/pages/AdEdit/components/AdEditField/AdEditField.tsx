import { IconX } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import s from './AdEditField.module.css';

interface AdEditFieldProps {
  label: string;
  required?: boolean;
  children: ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  canClear?: boolean;
  showError?: boolean;
  errorText?: string;
  className?: string;
  labelVariant?: 'section' | 'compact';
}

function AdEditField({
  label,
  required = false,
  children,
  clearable = false,
  onClear,
  canClear = true,
  showError = false,
  errorText,
  className,
  labelVariant = 'section',
}: AdEditFieldProps) {
  const labelClass = labelVariant === 'compact' ? s.labelCompact : s.labelSection;

  return (
    <div className={`${s.root} ${className ?? ''}`}>
      <span className={labelClass}>
        {required ? (
          <span className={s.starWrap}>
            <span className={`${s.star} ${labelVariant === 'compact' ? s.starCompact : ''}`} aria-hidden>
              *
            </span>
            {label}
          </span>
        ) : (
          label
        )}
      </span>

      <div className={s.controlWrap}>
        {children}
        {clearable && onClear && canClear && (
          <button type="button" onClick={onClear} className={s.clearButton} aria-label={`Очистить поле ${label}`}>
            <IconX size={9} stroke={3} />
          </button>
        )}
      </div>

      {showError && errorText && <div className={s.error}>{errorText}</div>}
    </div>
  );
}

export default AdEditField;
