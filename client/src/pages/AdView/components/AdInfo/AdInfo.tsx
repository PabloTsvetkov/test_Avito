import { Title } from '@mantine/core';
import { IconExclamationMark } from '@tabler/icons-react';
import type { AdSpec } from '../../types';
import s from './AdInfo.module.css';

interface AdInfoProps {
  specs: AdSpec[];
  missingFields: string[];
}

function AdInfo({ specs, missingFields }: AdInfoProps) {
  const labelWidth = `${Math.max(...specs.map((item) => item.label.length), 2) + 1}ch`;

  return (
    <div className={s.root}>
      {missingFields.length > 0 && (
        <div className={s.revisionAlert} role="status">
          <div className={s.revisionAlertHeader}>
            <span className={s.revisionIconBadge} aria-hidden>
              <IconExclamationMark className={s.revisionIconMark} size={11} stroke={2.5} />
            </span>
            <div className={s.revisionAlertTitle}>Требуются доработки</div>
          </div>
          <div className={s.revisionAlertBody}>
            <p className={s.revisionAlertIntro}>У объявления не заполнены поля:</p>
            <ul className={s.missingFields}>
              {missingFields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <Title order={2} className={s.title}>
        Характеристики
      </Title>

      <div className={s.specsList}>
        {specs.map((spec) => (
          <div key={spec.label} className={s.specRow}>
            <span className={s.specName} style={{ width: labelWidth }}>
              {spec.label}
            </span>
            <span className={s.specValue}>{spec.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdInfo;
