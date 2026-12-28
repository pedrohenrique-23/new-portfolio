'use client';

import Lenis from 'lenis';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { motionEnabled } from '@/lib/motion';
import { basePath } from '@/lib/site';

const COVER_MS = 650;

const targetTop = (hash: string) => {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  return target ? { target, top: target.getBoundingClientRect().top + window.scrollY } : null;
};

/** Rolagem suave, âncoras e a cortina de transição entre páginas. */
export function SmoothScroll() {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const pendingHash = useRef('');
  const covering = useRef(false);
  const [curtain, setCurtain] = useState<'idle' | 'cover' | 'reveal'>('idle');
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (!motionEnabled()) return;
    const instance = new Lenis({ autoRaf: true, lerp: 0.11 });
    lenis.current = instance;
    const scroll = (event: Event) => instance.scrollTo((event as CustomEvent<number>).detail, { duration: 1.2 });
    window.addEventListener('portfolio:scroll', scroll);
    return () => {
      window.removeEventListener('portfolio:scroll', scroll);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    let timer = 0;
    // Fase de captura na window: roda antes do next/link, que respeita o preventDefault.
    const onClick = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || !url.pathname.startsWith(basePath)) return;

      if (url.pathname === location.pathname) {
        const found = url.hash ? targetTop(url.hash) : null;
        if (!found || !lenis.current) return;
        event.preventDefault();
        history.pushState(history.state, '', url.hash);
        lenis.current.scrollTo(found.top, { duration: 1.4 });
        if (!found.target.hasAttribute('tabindex')) found.target.tabIndex = -1;
        found.target.focus({ preventScroll: true });
        return;
      }

      if (!lenis.current) return;
      event.preventDefault();
      if (covering.current) return;
      covering.current = true;
      pendingHash.current = url.hash;
      const path = url.pathname.slice(basePath.length) || '/';
      router.prefetch(path);
      setLabel(link.dataset.label ?? '');
      setCurtain('cover');
      timer = window.setTimeout(() => router.push(path + url.hash), COVER_MS);
    };
    window.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('click', onClick, true);
      clearTimeout(timer);
    };
  }, [router]);

  useEffect(() => {
    if (!covering.current) return;
    const frame = requestAnimationFrame(() => {
      lenis.current?.resize();
      const found = pendingHash.current ? targetTop(pendingHash.current) : null;
      lenis.current?.scrollTo(found?.top ?? 0, { immediate: true, force: true });
      covering.current = false;
      setCurtain('reveal');
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <div
      className="curtain"
      data-state={curtain}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (curtain === 'reveal' && event.target === event.currentTarget.lastElementChild) setCurtain('idle');
      }}
    >
      <i />
      <i>
        <span>{label}</span>
      </i>
    </div>
  );
}
