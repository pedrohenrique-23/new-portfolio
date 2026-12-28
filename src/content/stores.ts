import type { StaticImageData } from 'next/image';

import bandai from '@/assets/stores/bandai.webp';
import hangLoose from '@/assets/stores/hang-loose.webp';
import hurley from '@/assets/stores/hurley.webp';
import ironStudios from '@/assets/stores/iron-studios.webp';
import mariMaria from '@/assets/stores/mari-maria.webp';
import montecristo from '@/assets/stores/montecristo.webp';
import njrEyewear from '@/assets/stores/njr-eyewear.webp';
import rusty from '@/assets/stores/rusty.webp';
import scarfMe from '@/assets/stores/scarf-me.webp';
import volcom from '@/assets/stores/volcom.webp';

export type Store = {
  name: string;
  segment: string;
  url: string;
  image: StaticImageData;
  /** Cor da luz de fundo quando a loja está em destaque */
  color: string;
  /** Tecnologia da vitrine */
  platform: 'Liquid' | 'Hydrogen';
  /** Case público da agência, quando existir */
  caseUrl?: string;
  /** O que você fez na loja, numa frase curta. Aparece ao lado do nome quando preenchido. */
  contribution?: string;
};

const agencyCase = (handle: string) => `https://shakersagencia.com.br/products/${handle}`;

/** A ordem do array define a ordem no site. */
export const stores: Store[] = [
  { name: 'Iron Studios', segment: 'Estátuas colecionáveis', url: 'https://ironstudios.com.br/', image: ironStudios, color: '#0f6b3a', platform: 'Liquid', caseUrl: agencyCase('iron-studios') },
  { name: 'Bandai Brasil', segment: 'Action figures e colecionáveis', url: 'https://bandaibrasil.com.br/', image: bandai, color: '#b3341a', platform: 'Liquid' },
  { name: 'Mari Maria Makeup', segment: 'Maquiagem', url: 'https://www.marimariamakeup.com/', image: mariMaria, color: '#a8480f', platform: 'Liquid', caseUrl: agencyCase('mari-maria-makeup') },
  { name: 'Montecristo', segment: 'Joalheria', url: 'https://montecristo.com.br/', image: montecristo, color: '#6d6558', platform: 'Liquid', caseUrl: agencyCase('montecristo-joalheria') },
  { name: 'Scarf Me', segment: 'Lenços e acessórios', url: 'https://scarfme.com.br/', image: scarfMe, color: '#8a4560', platform: 'Liquid', caseUrl: agencyCase('scarfme') },
  { name: 'Hurley', segment: 'Surfwear', url: 'https://hurley.com.br/', image: hurley, color: '#1667a3', platform: 'Liquid' },
  { name: 'Volcom', segment: 'Surf e skate', url: 'https://volcom.com.br/', image: volcom, color: '#4c4c56', platform: 'Liquid' },
  { name: 'Rusty', segment: 'Surfwear', url: 'https://rusty.com.br/', image: rusty, color: '#a82a3c', platform: 'Liquid' },
  { name: 'Hang Loose', segment: 'Surfwear e lifestyle', url: 'https://hangloose.com.br/', image: hangLoose, color: '#6f6a2c', platform: 'Liquid' },
  { name: 'NJR Eyewear', segment: 'Óculos', url: 'https://njreyewear.com/', image: njrEyewear, color: '#6f6a08', platform: 'Liquid' },
];
