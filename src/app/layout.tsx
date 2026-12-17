import type { Metadata, Viewport } from 'next';
import { DM_Mono, Manrope } from 'next/font/google';

import { CursorFollower } from '@/components/CursorFollower';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { RevealObserver } from '@/components/RevealObserver';
import { profile } from '@/content/profile';
import { siteOrigin, siteUrl } from '@/lib/site';

import './globals.css';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

const description =
  'Portfólio de Pedro Silva, desenvolvedor front-end. Interfaces modernas e acessíveis com React, Next.js, TypeScript e Shopify.';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: `${profile.name} | ${profile.role}`, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.fullName, url: siteUrl }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: `${siteUrl}/`,
    siteName: profile.name,
    title: `${profile.name} | ${profile.role}`,
    description,
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#101113' },
    { media: '(prefers-color-scheme: light)', color: '#f4f3ef' },
  ],
};

// Aplica o tema salvo antes da primeira pintura para evitar o "piscar" de cores.
const themeScript = `try{var t=localStorage.getItem('portfolio-theme');if(t==='light')document.documentElement.dataset.theme='light'}catch(e){}document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <RevealObserver />
        <CursorFollower />
      </body>
    </html>
  );
}
