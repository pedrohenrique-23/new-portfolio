import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Inter_Tight } from 'next/font/google';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { RevealObserver } from '@/components/RevealObserver';
import { SmoothScroll } from '@/components/SmoothScroll';
import { profile } from '@/content/profile';
import { siteOrigin, siteUrl } from '@/lib/site';

import './globals.css';

const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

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
  themeColor: '#0b0b0d',
};

// As animações só entram com JavaScript ativo e sem "reduzir movimento" no sistema.
const motionScript = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${interTight.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <div className="bottom-blur" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <RevealObserver />
        <SmoothScroll />
      </body>
    </html>
  );
}
