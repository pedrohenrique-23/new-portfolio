'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { motionEnabled } from '@/lib/motion';

/** Marca com data-in os elementos .reveal e [data-reveal] que entram na tela. */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (!motionEnabled()) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute('data-in', '');
          observer.unobserve(entry.target);
        }),
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('.reveal:not([data-in]), [data-reveal]:not([data-in])').forEach((element) => observer.observe(element));

    // O desfoque do pé da tela sai de cena quando o fim da página aparece.
    const end = new IntersectionObserver(([entry]) => document.body.toggleAttribute('data-end', entry.isIntersecting));
    const bar = document.querySelector('.footer-bar');
    if (bar) end.observe(bar);
    return () => {
      observer.disconnect();
      end.disconnect();
    };
  }, [pathname]);

  return null;
}
