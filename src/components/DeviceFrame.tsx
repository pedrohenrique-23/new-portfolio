import Image from 'next/image';

import type { ProjectImage } from '@/content/projects';

type Props = {
  image: ProjectImage;
  url?: string;
  sizes: string;
  priority?: boolean;
};

/** Moldura de navegador (ou celular) para prints de projeto. */
export function DeviceFrame({ image, url, sizes, priority }: Props) {
  if (image.device === 'mobile') {
    return (
      <div className="phone-frame">
        <Image src={image.src} alt={image.alt} sizes={sizes} priority={priority} placeholder="blur" />
      </div>
    );
  }
  const host = url ? new URL(url).host : undefined;
  return (
    <div className="browser-frame">
      <div className="browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {host && <span>{host}</span>}
      </div>
      <Image src={image.src} alt={image.alt} sizes={sizes} priority={priority} placeholder="blur" />
    </div>
  );
}
