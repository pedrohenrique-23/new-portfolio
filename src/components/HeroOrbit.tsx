'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

import portrait from '@/assets/profile.webp';
import { projects } from '@/content/projects';
import { stores } from '@/content/stores';
import { motionEnabled, onScrollFrame } from '@/lib/motion';

const SLOTS = 5;
const covers = projects.filter((project) => project.slug !== 'cine-react').map((project) => project.cover.src);
// Cada cartão alterna entre uma loja e um projeto.
const pools = Array.from({ length: SLOTS }, (_, slot) => [
  stores[slot % stores.length].image,
  covers[slot % covers.length],
  stores[(slot + SLOTS) % stores.length].image,
]);

/** Retrato em preto e branco com trabalhos orbitando atrás. */
export function HeroOrbit() {
  const [steps, setSteps] = useState<number[]>(() => Array(SLOTS).fill(0));

  useEffect(() => {
    if (!motionEnabled()) return;
    let turn = 0;
    const timer = window.setInterval(() => {
      if (document.hidden || window.scrollY > window.innerHeight) return;
      const slot = (turn++ * 2) % SLOTS;
      setSteps((current) => current.map((step, index) => (index === slot ? step + 1 : step)));
    }, 1300);

    const root = document.querySelector<HTMLElement>('.hero')!;
    const move = (event: PointerEvent) => {
      root.style.setProperty('--mx', String(event.clientX / window.innerWidth - 0.5));
      root.style.setProperty('--my', String(event.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener('pointermove', move, { passive: true });
    const stop = onScrollFrame(() => {
      const progress = Math.min(1, window.scrollY / window.innerHeight);
      root.style.setProperty('--leave', String(progress));
      root.style.visibility = window.scrollY > window.innerHeight * 1.8 ? 'hidden' : '';
    });
    return () => {
      clearInterval(timer);
      window.removeEventListener('pointermove', move);
      stop();
    };
  }, []);

  return (
    <div className="hero-visual">
      <div className="orbit" aria-hidden="true">
        {pools.map((pool, slot) => (
          <div key={slot} className="orbit-card">
            {pool.map((image, index) => (
              <Image key={index} src={image} alt="" sizes="240px" data-active={steps[slot] % pool.length === index || undefined} />
            ))}
          </div>
        ))}
      </div>
      <Image className="hero-portrait" src={portrait} alt="Retrato de Pedro Silva sorrindo, de camiseta preta" priority sizes="(max-width: 900px) 110vw, 52vw" />
    </div>
  );
}
