import { IconPhoto } from '@tabler/icons-react';
import s from './AdPhotos.module.css';

interface AdPhotosProps {
  photos: string[];
}

function AdPhotos({ photos }: AdPhotosProps) {
  if (photos.length === 0) {
    return (
      <div className={s.mainPhotoPlaceholder}>
        <IconPhoto size={90} color="var(--ui-icon-muted)" />
      </div>
    );
  }

  const [mainPhoto, ...otherPhotos] = photos;

  return (
    <div className={s.root}>
      <div className={s.mainPhoto}>
        <IconPhoto size={90} color="var(--ui-icon-muted)" />
        <span className={s.photoText}>{mainPhoto}</span>
      </div>

      {otherPhotos.length > 0 && (
        <div className={s.thumbsScroller}>
          {otherPhotos.map((photo) => (
            <div key={photo} className={s.thumb}>
              <IconPhoto size={32} color="var(--ui-icon-muted)" />
              <span className={s.thumbText}>{photo}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdPhotos;
