'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';

import type { ProjectImage } from '@/content/projects';

import { DeviceFrame } from './DeviceFrame';
import { Icon } from './Icon';

export function Gallery({ images, title, url }: { images: ProjectImage[]; title: string; url?: string }) {
  const [current, setCurrent] = useState(0);
  const go = useCallback((index: number) => setCurrent((index + images.length) % images.length), [images.length]);
  const image = images[current];

  return (
    <div
      className="gallery"
      role="region"
      aria-roledescription="carrossel"
      aria-label={`Galeria de ${title}`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') go(current - 1);
        if (event.key === 'ArrowRight') go(current + 1);
      }}
    >
      <div className={`gallery-stage${image.device === 'mobile' ? ' is-mobile' : ''}`}>
        <DeviceFrame key={current} image={image} url={url} sizes="(max-width: 1100px) 92vw, 1100px" />
        <button type="button" className="gallery-nav gallery-prev" onClick={() => go(current - 1)} aria-label="Imagem anterior">
          <Icon name="arrowLeft" />
        </button>
        <button type="button" className="gallery-nav gallery-next" onClick={() => go(current + 1)} aria-label="Próxima imagem">
          <Icon name="arrowRight" />
        </button>
      </div>
      <div className="gallery-caption">
        <span className="gallery-count" aria-live="polite">
          {String(current + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
        <p>{image.alt}</p>
      </div>
      <div className="gallery-thumbs">
        {images.map((item, index) => (
          <button
            key={item.alt}
            type="button"
            onClick={() => go(index)}
            aria-label={`Ver imagem ${index + 1}: ${item.alt}`}
            aria-current={index === current}
          >
            <Image src={item.src} alt="" sizes="140px" />
          </button>
        ))}
      </div>
    </div>
  );
}
