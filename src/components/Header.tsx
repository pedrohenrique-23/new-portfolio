'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { profile } from '@/content/profile';
import { onScrollFrame } from '@/lib/motion';

import { Icon } from './Icon';

const links = [
  { href: '/#inicio', label: 'Início' },
  { href: '/#sobre', label: 'Sobre mim' },
  { href: '/#lojas', label: 'Lojas Shopify' },
  { href: '/#stack', label: 'Stack' },
  { href: '/#projetos', label: 'Projetos' },
  { href: '/#trajetoria', label: 'Trajetória' },
  { href: '/#contato', label: 'Contato' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState<'light' | 'dark'>('light');
  const pathname = usePathname();
  const nav = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  // O logo muda de cor conforme a seção que está atrás dele.
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('[data-tone]')];
    let frame = 0;
    const read = () => {
      const current = sections.findLast((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 42 && rect.bottom > 42;
      });
      if (current) setTone(current.dataset.tone as 'light' | 'dark');
    };
    // Espera um quadro: as cenas mudam de tamanho no mesmo scroll.
    const stop = onScrollFrame(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    });
    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <header className="header" data-over={tone}>
      <Link href="/" className="logo" aria-label={`${profile.name}, início`}>
        ps<i aria-hidden="true" />
      </Link>

      <div className="nav" ref={nav}>
        <button
          ref={toggle}
          type="button"
          className="pill pill-menu"
          aria-expanded={open}
          aria-controls="navegacao"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="roll" data-on={open || undefined}>
            <span aria-hidden={open}>Menu</span>
            <span aria-hidden={!open}>Fechar</span>
          </span>
          <i aria-hidden="true" />
        </button>
        <Link href="/#contato" className="pill pill-contact">
          Contato
          <i aria-hidden="true">
            <Icon name="arrowRight" size={15} />
            <Icon name="arrowRight" size={15} />
          </i>
        </Link>

        <nav className="menu" id="navegacao" aria-label="Navegação principal" data-open={open || undefined} inert={!open}>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="menu-social mono">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" size={12} /> LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={13} /> GitHub ↗
            </a>
          </p>
        </nav>
      </div>

      <a
        href={profile.whatsapp}
        className="round"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp (abre em nova aba)"
        title="WhatsApp"
      >
        <Icon name="whatsapp" />
      </a>
    </header>
  );
}
