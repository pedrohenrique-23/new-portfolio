'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

import { stores } from '@/content/stores';
import { motionEnabled, onScrollFrame, sceneProgress, scrollToY, smooth } from '@/lib/motion';

import { Icon } from './Icon';

const STEP = 42;
const last = stores.length - 1;
const pad = (value: number) => String(value).padStart(2, '0');

/** Hélice 3D de lojas controlada pelo scroll. Sem animação, vira uma grade comum. */
export function StoreWheel() {
  const scene = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const store = stores[active];

  useEffect(() => {
    const root = scene.current;
    if (!root || !motionEnabled()) return;
    const cards = [...root.querySelectorAll<HTMLElement>('.wheel-card')];

    return onScrollFrame(() => {
      const rect = root.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) return;
      const raw = sceneProgress(root) * last;
      const base = Math.min(last - 1, Math.floor(raw));
      // Desacelera em cada loja para dar tempo de olhar.
      const position = base + smooth(smooth(raw - base));
      const radius = cards[0].offsetWidth * 1.42;
      cards.forEach((card, index) => {
        const offset = index - position;
        const angle = offset * STEP;
        const depth = (1 - Math.cos((angle * Math.PI) / 180)) / 2;
        const hidden = Math.abs(angle) > 215;
        card.style.visibility = hidden ? 'hidden' : 'visible';
        if (hidden) return;
        card.style.transform = `translate(-50%, -50%) translate3d(0, ${offset * 7}svh, ${-radius}px) rotateY(${angle}deg) translateZ(${radius}px)`;
        card.style.setProperty('--shade', Math.min(0.86, depth * 1.5).toFixed(3));
      });
      setActive(Math.round(position));
    });
  }, []);

  const goTo = (index: number) => {
    const root = scene.current;
    if (!root || !motionEnabled()) return;
    const top = root.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (index / last) * (root.offsetHeight - window.innerHeight));
  };

  return (
    <div ref={scene} className="wheel" style={{ '--glow': store.color, '--count': stores.length } as CSSProperties}>
      <div className="wheel-stage">
        <ul className="wheel-ring">
          {stores.map((item, index) => (
            <li key={item.name} className="wheel-card">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onFocus={(event) => event.currentTarget.matches(':focus-visible') && goTo(index)}
                onClick={(event) => {
                  if (index === active || !motionEnabled()) return;
                  event.preventDefault();
                  goTo(index);
                }}
              >
                <Image src={item.image} alt="" sizes="(max-width: 700px) 80vw, 56vw" />
                <span className="wheel-caption">
                  <b>{item.name}</b> {item.segment}
                  <span className="sr-only"> (abre a loja em nova aba)</span>
                </span>
              </a>
              {item.caseUrl && (
                <a className="wheel-case" href={item.caseUrl} target="_blank" rel="noopener noreferrer">
                  Ver case ↗<span className="sr-only"> de {item.name} (abre em nova aba)</span>
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="wheel-info">
          <div key={store.name} className="wheel-name">
            <p className="wheel-title" aria-hidden="true">
              {store.name}
            </p>
            {store.contribution && <p>{store.contribution}</p>}
          </div>
          <div className="wheel-side">
            <p className="mono" aria-hidden="true">
              {store.segment}
              <br />
              Shopify + {store.platform}
              <br />
              <span>
                {pad(active + 1)} de {pad(stores.length)}
              </span>
            </p>
            <div className="wheel-actions">
              {store.caseUrl && (
                <a className="button button-line" href={store.caseUrl} target="_blank" rel="noopener noreferrer">
                  Case <span className="sr-only">de {store.name} no site da agência (abre em nova aba)</span>
                  <Icon name="arrowUpRight" size={15} />
                </a>
              )}
              <a className="button button-white" href={store.url} target="_blank" rel="noopener noreferrer">
                Ver loja <span className="sr-only">{store.name} (abre em nova aba)</span>
                <Icon name="arrowRight" size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
