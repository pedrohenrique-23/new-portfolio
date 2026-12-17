'use client';

import { useEffect, useRef } from 'react';

const interactive = 'a, button, [role="button"], input, textarea, select, summary, label';

/** Realce que acompanha o cursor em telas com mouse. */
export function CursorFollower() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const move = (event: PointerEvent) => {
      element.style.setProperty('--x', `${event.clientX}px`);
      element.style.setProperty('--y', `${event.clientY}px`);
      element.classList.add('is-visible');
      element.classList.toggle('is-hovering', !!(event.target as Element | null)?.closest?.(interactive));
    };
    const leave = () => element.classList.remove('is-visible');
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <div ref={ref} className="cursor-follower" aria-hidden="true" />;
}
