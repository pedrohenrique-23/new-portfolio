import type { StaticImageData } from 'next/image';

import aurafitHome from '@/assets/projects/aurafit-home.webp';
import aurafitCategorias from '@/assets/projects/aurafit-categorias.webp';
import aurafitProdutos from '@/assets/projects/aurafit-produtos.webp';
import aurafitProduto from '@/assets/projects/aurafit-produto.webp';
import aurafitSobre from '@/assets/projects/aurafit-sobre.webp';
import aurafitMobile from '@/assets/projects/aurafit-mobile.webp';
import aurenHome from '@/assets/projects/auren-home.webp';
import aurenVisao from '@/assets/projects/auren-visao.webp';
import aurenColecao from '@/assets/projects/auren-colecao.webp';
import aurenDetalhe from '@/assets/projects/auren-detalhe.webp';
import aurenMobile from '@/assets/projects/auren-mobile.webp';
import mindoraHabitos from '@/assets/projects/mindora-habitos.webp';
import mindoraSono from '@/assets/projects/mindora-sono.webp';
import mindoraAnotacoes from '@/assets/projects/mindora-anotacoes.webp';
import mindoraMetas from '@/assets/projects/mindora-metas.webp';
import mindoraNovaTarefa from '@/assets/projects/mindora-nova-tarefa.webp';
import mindoraLogin from '@/assets/projects/mindora-login.webp';
import mercattoLogin from '@/assets/projects/mercatto-login.webp';
import cineReactLogin from '@/assets/projects/cine-react-login.webp';
import devburguerHome from '@/assets/projects/devburguer-home.webp';
import devburguerCardapio from '@/assets/projects/devburguer-cardapio.webp';

export type ProjectKind = 'E-commerce' | 'Web App' | 'Sistema' | 'Landing Page';

export type ProjectImage = {
  src: StaticImageData;
  alt: string;
  /** "mobile" exibe a imagem numa moldura de celular */
  device?: 'desktop' | 'mobile';
};

export type Project = {
  slug: string;
  title: string;
  /** Frase curta usada no card */
  tagline: string;
  /** Resumo de 1 a 2 frases no topo do case */
  summary: string;
  kind: ProjectKind;
  /** Destaques aparecem em tamanho grande na home */
  featured: boolean;
  /** Cores do painel na home */
  theme: { background: string; text: string; button: string };
  cover: ProjectImage;
  gallery: ProjectImage[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  context: string;
  solution: string;
  highlights: { title: string; text: string }[];
  learnings?: string[];
};

export const projects: Project[] = [
  {
    slug: 'aurafit',
    title: 'Aura Fit',
    tagline: 'Loja de moda fitness feminina com catálogo, filtros e página de produto.',
    summary:
      'Front-end de e-commerce para uma marca de moda fitness, com navegação por categorias, catálogo filtrável, página de produto e uma linguagem visual editorial.',
    kind: 'E-commerce',
    featured: true,
    theme: { background: '#e6d5c7', text: '#2a1218', button: '#7a1f38' },
    cover: { src: aurafitHome, alt: 'Hero da Aura Fit com a chamada "Seu ritmo. Sua presença."' },
    gallery: [
      { src: aurafitHome, alt: 'Página inicial com hero editorial' },
      { src: aurafitCategorias, alt: 'Atalhos de categoria e vitrine de produtos em destaque' },
      { src: aurafitProdutos, alt: 'Catálogo com busca e filtro por categoria' },
      { src: aurafitProduto, alt: 'Página de produto com galeria, tamanhos, cores e compra' },
      { src: aurafitSobre, alt: 'Página institucional da marca' },
      { src: aurafitMobile, alt: 'Versão mobile da página inicial', device: 'mobile' },
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    liveUrl: 'https://aurafit-olive.vercel.app/',
    context:
      'A Aura Fit é uma marca fictícia de moda fitness feminina. O objetivo foi construir uma loja que transmitisse o posicionamento da marca, com fotografia em destaque e tipografia editorial, sem perder a clareza de um fluxo de compra.',
    solution:
      'A loja foi organizada como uma aplicação React com rotas próprias para início, catálogo, categorias, produto, marca e contato. O catálogo aceita filtro por categoria via URL, cada produto tem página dedicada com seleção de tamanho e cor, e o contato direto acontece pelo WhatsApp, um canal comum no varejo brasileiro.',
    highlights: [
      {
        title: 'Arquitetura de catálogo',
        text: 'Categorias, listagem e produto são rotas independentes. O filtro fica na URL (/produtos?categoria=tops), então cada recorte do catálogo pode ser compartilhado.',
      },
      {
        title: 'Página de produto orientada à compra',
        text: 'Galeria, preço, seleção de tamanho e cor e o botão de compra ficam visíveis na primeira dobra, com os detalhes da peça logo abaixo.',
      },
      {
        title: 'Direção visual de marca',
        text: 'Contraste entre fonte sem serifa e itálico serifado, paleta quente e fotografia em tela cheia criam uma vitrine com cara de marca, não de template.',
      },
      {
        title: 'Responsivo de verdade',
        text: 'A composição da hero e da vitrine foi pensada para o celular, onde está a maior parte do tráfego de moda.',
      },
    ],
    learnings: [
      'Como estruturar um catálogo para que filtros e categorias funcionem bem com links e com o botão voltar.',
      'O mesmo raciocínio de vitrine, produto e conversão que aplico no dia a dia com Shopify.',
    ],
  },
  {
    slug: 'mindora',
    title: 'Mindora',
    tagline: 'Caderno digital com tarefas, hábitos, sono e metas num só lugar.',
    summary:
      'Aplicação de organização pessoal inspirada no bullet journal, com autenticação, dados na nuvem e módulos de tarefas, hábitos, anotações, sono e metas.',
    kind: 'Web App',
    featured: true,
    theme: { background: '#c8ff2e', text: '#101300', button: '#0b0b0d' },
    cover: { src: mindoraHabitos, alt: 'Tela de hábitos e rotina do Mindora' },
    gallery: [
      { src: mindoraHabitos, alt: 'Acompanhamento de hábitos e rotina' },
      { src: mindoraSono, alt: 'Controle de sono com métricas e gráfico diário' },
      { src: mindoraMetas, alt: 'Metas e vision board com progresso financeiro' },
      { src: mindoraAnotacoes, alt: 'Anotações com busca e filtros' },
      { src: mindoraNovaTarefa, alt: 'Criação de tarefa com status, prioridade e recorrência' },
      { src: mindoraLogin, alt: 'Tela de login' },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    liveUrl: 'https://brain-notebook.vercel.app/',
    repoUrl: 'https://github.com/pedrohenrique-23/brain-notebook',
    context:
      'Quem organiza a rotina costuma espalhar tarefas, hábitos e metas em vários aplicativos. A proposta do Mindora é juntar tudo num caderno digital com a flexibilidade de um bullet journal.',
    solution:
      'O app reúne anotações, tarefas, hábitos, registro de sono e metas pessoais, profissionais e financeiras. A autenticação e a persistência ficam no Supabase, com PostgreSQL e políticas de Row Level Security para que cada usuário acesse apenas os próprios dados.',
    highlights: [
      {
        title: 'Segurança por linha (RLS)',
        text: 'As regras de acesso ficam no banco: mesmo que o front-end erre uma consulta, o PostgreSQL só devolve os registros do usuário autenticado.',
      },
      {
        title: 'Migração do armazenamento local',
        text: 'Uma ferramenta move os dados salvos no navegador para a nuvem, para quem começou a usar o app antes de criar conta.',
      },
      {
        title: 'Vários domínios num só produto',
        text: 'Tarefas com recorrência e prioridade, hábitos, métricas de sono com gráfico e metas com progresso, sob a mesma navegação.',
      },
    ],
    learnings: [
      'Modelar dados e permissões no banco em vez de confiar só no front-end.',
      'Manter consistência visual entre módulos com necessidades bem diferentes.',
    ],
  },
  {
    slug: 'mercatto',
    title: 'Mercatto',
    tagline: 'Gestão comercial e frente de caixa para pequenos mercados.',
    summary:
      'Sistema web de PDV e gestão para mercantis e pequenos comércios, em evolução para um SaaS multi-tenant.',
    kind: 'Sistema',
    featured: true,
    theme: { background: '#0c3b26', text: '#f3fff6', button: '#c8ff2e' },
    cover: { src: mercattoLogin, alt: 'Tela de entrada do Mercatto' },
    gallery: [{ src: mercattoLogin, alt: 'Tela de entrada com apresentação do produto' }],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Supabase'],
    liveUrl: 'https://mercantil-app.vercel.app/',
    context:
      'Mercantis de bairro costumam controlar caixa, estoque e fiado em cadernos ou planilhas. O Mercatto nasceu para dar a esses comércios um sistema simples, rápido no caixa e preparado para atender várias lojas.',
    solution:
      'O sistema cobre o ciclo do pequeno comércio: frente de caixa, estoque, abertura e fechamento de caixa, clientes com fiado e um painel financeiro. A base multi-tenant isola os dados de cada empresa.',
    highlights: [
      {
        title: 'PDV pensado para velocidade',
        text: 'Atalhos de teclado (F2, F8, ESC), leitor de código de barras e múltiplas formas de pagamento com validação antes de fechar a venda.',
      },
      {
        title: 'Estoque e caixa sob controle',
        text: 'Alerta de estoque mínimo, validação de duplicidade por empresa, sangrias, suprimentos e conferência física no fechamento.',
      },
      {
        title: 'Fiado e financeiro',
        text: 'Controle de saldo devedor por cliente e painel de entradas e saídas com resultado líquido.',
      },
      {
        title: 'Comprovantes térmicos',
        text: 'Emissão e impressão de comprovantes não fiscais para impressoras de 58 mm e 80 mm.',
      },
    ],
  },
  {
    slug: 'auren',
    title: 'Auren',
    tagline: 'Landing page de relógios de luxo com direção de arte e interações.',
    summary:
      'Landing page para uma marca fictícia de relógios, construída sem framework, com foco em tipografia, ritmo de rolagem e microinterações.',
    kind: 'Landing Page',
    featured: false,
    theme: { background: '#14120f', text: '#fff', button: '#c9a45c' },
    cover: { src: aurenHome, alt: 'Hero da Auren com relógio escuro e a chamada "Beyond the Ordinary."' },
    gallery: [
      { src: aurenHome, alt: 'Hero com o relógio em destaque' },
      { src: aurenVisao, alt: 'Seção de manifesto com tipografia editorial' },
      { src: aurenColecao, alt: 'Coleção com os três modelos' },
      { src: aurenDetalhe, alt: 'Seção sobre engenharia e acabamento' },
      { src: aurenMobile, alt: 'Versão mobile da hero', device: 'mobile' },
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://pedrohenrique-23.github.io/lp-auren/',
    repoUrl: 'https://github.com/pedrohenrique-23/lp-auren',
    context:
      'Marcas de luxo vendem percepção antes de produto. O desafio foi traduzir isso numa página: silêncio visual, tipografia forte e detalhes que recompensam quem rola e explora.',
    solution:
      'A página alterna seções escuras e claras para criar ritmo, apresenta a coleção modelo a modelo e termina com um mostrador interativo que responde ao movimento do cursor.',
    highlights: [
      {
        title: 'Interação no mostrador',
        text: 'A peça reage ao cursor sem perder o equilíbrio da composição, um detalhe que convida a explorar.',
      },
      {
        title: 'Sistema tipográfico',
        text: 'Serifada com itálico para os títulos e uma sem serifa espaçada para rótulos, sustentando o tom premium.',
      },
      {
        title: 'Sem dependências',
        text: 'HTML, CSS e JavaScript puros: página leve, rápida e sem custo de framework.',
      },
    ],
  },
  {
    slug: 'cine-react',
    title: 'Cine React',
    tagline: 'Catálogo e busca de filmes consumindo API externa.',
    summary: 'Aplicação para buscar e explorar filmes, com detalhes, sinopses e classificações vindos de uma API externa.',
    kind: 'Web App',
    featured: false,
    theme: { background: '#1c1c1e', text: '#fff', button: '#e50914' },
    cover: { src: cineReactLogin, alt: 'Tela de login do Cine React' },
    gallery: [{ src: cineReactLogin, alt: 'Tela de login' }],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'REST API'],
    liveUrl: 'https://projeto-cine-react.vercel.app/',
    repoUrl: 'https://github.com/pedrohenrique-23/cine-react',
    context: 'Projeto para praticar consumo de APIs REST, estados de carregamento e componentização em React.',
    solution: 'A aplicação consome uma API de filmes para listar títulos, buscar por nome e exibir detalhes de cada filme.',
    highlights: [
      { title: 'Consumo de API', text: 'Requisições, tratamento de carregamento e erro e exibição dos dados retornados.' },
      { title: 'Componentização', text: 'Listagem, busca e detalhe organizados em componentes reutilizáveis.' },
    ],
  },
  {
    slug: 'dev-burguer',
    title: 'Dev Burguer',
    tagline: 'Cardápio digital com carrinho e pedido pelo WhatsApp.',
    summary:
      'Cardápio interativo para hamburgueria, com carrinho, cálculo de total e envio do pedido direto para o WhatsApp.',
    kind: 'Landing Page',
    featured: false,
    theme: { background: '#2a1a0c', text: '#fff', button: '#ef4444' },
    cover: { src: devburguerHome, alt: 'Página inicial do Dev Burguer' },
    gallery: [
      { src: devburguerHome, alt: 'Topo com dados da loja e horário de funcionamento' },
      { src: devburguerCardapio, alt: 'Cardápio de hambúrgueres e bebidas' },
    ],
    stack: ['HTML', 'JavaScript', 'Tailwind CSS'],
    liveUrl: 'https://dev-burguer-pedrosilva.vercel.app/',
    repoUrl: 'https://github.com/pedrohenrique-23/cardapio-online',
    context: 'Pequenos restaurantes recebem a maior parte dos pedidos pelo WhatsApp, muitas vezes de forma desorganizada.',
    solution:
      'O cliente monta o pedido no cardápio, confere o total no carrinho e envia uma mensagem já formatada para o WhatsApp da loja.',
    highlights: [
      { title: 'Carrinho', text: 'Adição, remoção e cálculo de total feitos no navegador, sem back-end.' },
      { title: 'Pedido pronto', text: 'A mensagem chega ao restaurante organizada, com itens, quantidades e total.' },
      { title: 'Informações da loja', text: 'Endereço e horário de funcionamento visíveis logo no topo da página.' },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
