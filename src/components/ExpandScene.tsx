'use client';

import { useEffect, useRef, type ReactNode } from 'react';

import { clamp, lerp, motionEnabled, onScrollFrame, sceneProgress, scrollToY, smooth } from '@/lib/motion';

type Props = {
  className: string;
  /** Título com um elemento [data-slot], de onde a mídia parte. */
  title: ReactNode;
  media: ReactNode;
  /** Conteúdo que aparece quando a mídia ocupa a tela. */
  children: ReactNode;
};

const EXPAND_FROM = 0.14;
const EXPAND_TO = 0.55;

/** Cena presa ao scroll: a mídia nasce dentro do título e cresce até a tela cheia. */
export function ExpandScene({ className, title, media, children }: Props) {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = scene.current;
    if (!root || !motionEnabled()) return;
    const stage = root.querySelector<HTMLElement>('.expand-stage')!;
    const slot = root.querySelector<HTMLElement>('[data-slot]')!;
    const box = root.querySelector<HTMLElement>('.expand-media')!;

    return onScrollFrame(() => {
      const rect = root.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) return;
      // offsetLeft/Top ignora transforms, então a origem não muda durante a animação.
      let left = 0;
      let top = 0;
      for (let node: HTMLElement | null = slot; node && node !== stage; node = node.offsetParent as HTMLElement | null) {
        left += node.offsetLeft;
        top += node.offsetTop;
      }
      const progress = sceneProgress(root);
      const expand = smooth(clamp((progress - EXPAND_FROM) / (EXPAND_TO - EXPAND_FROM)));
      box.style.left = `${lerp(left, 0, expand)}px`;
      box.style.top = `${lerp(top, 0, expand)}px`;
      box.style.width = `${lerp(slot.offsetWidth, stage.offsetWidth, expand)}px`;
      box.style.height = `${lerp(slot.offsetHeight, stage.offsetHeight, expand)}px`;
      box.style.borderRadius = `${lerp(14, 0, expand)}px`;
      root.style.setProperty('--e', expand.toFixed(4));
      root.toggleAttribute('data-open', progress > EXPAND_TO - 0.03);
    });
  }, []);

  // Quem chega pelo teclado é levado ao ponto em que o conteúdo está visível.
  const reveal = () => {
    const root = scene.current;
    if (!root || !motionEnabled() || root.hasAttribute('data-open')) return;
    scrollToY(root.getBoundingClientRect().top + window.scrollY + (root.offsetHeight - window.innerHeight) * 0.75);
  };

  return (
    <div ref={scene} className={`expand ${className}`}>
      <div className="expand-stage">
        <div className="expand-title" data-reveal>
          {title}
        </div>
        <div className="expand-media" data-reveal data-tone="dark">
          {media}
        </div>
        <div className="expand-content" onFocus={reveal}>{children}</div>
      </div>
    </div>
  );
}
