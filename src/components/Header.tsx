'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { profile } from '@/content/profile';

import { Icon } from './Icon';

const links = [
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#lojas', label: 'Lojas Shopify' },
  { href: '/#projetos', label: 'Projetos' },
  { href: '/#trajetoria', label: 'Trajetória' },
  { href: '/#contato', label: 'Contato' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const pathname = usePathname();

  useEffect(() => setLight(document.documentElement.dataset.theme === 'light'), []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    if (next) document.documentElement.dataset.theme = 'light';
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem('portfolio-theme', next ? 'light' : 'dark');
    } catch {}
  };

  return (
    <header className="header">
      <Link href="/" className="logo" aria-label={`${profile.name}, início`}>
        <span aria-hidden="true">PS</span>
        <b>{profile.name}</b>
      </Link>
      <nav className={`navbar${open ? ' is-open' : ''}`} id="navegacao" aria-label="Navegação principal">
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <a
          href={profile.whatsapp}
          className="icon-button"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar no WhatsApp (abre em nova aba)"
          title="WhatsApp"
        >
          <Icon name="whatsapp" />
        </a>
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={light ? 'Ativar tema escuro' : 'Ativar tema claro'}
        >
          <Icon name={light ? 'moon' : 'sun'} />
        </button>
        <button
          type="button"
          className="icon-button menu-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="navegacao"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
