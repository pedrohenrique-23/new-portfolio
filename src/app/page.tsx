import Image from 'next/image';

import portrait from '@/assets/profile.webp';
import { CodeWindow } from '@/components/CodeWindow';
import { ContactForm } from '@/components/ContactForm';
import { ExpandScene } from '@/components/ExpandScene';
import { HeroOrbit } from '@/components/HeroOrbit';
import { Icon } from '@/components/Icon';
import { ProjectPanels } from '@/components/ProjectPanels';
import { ProjectRows } from '@/components/ProjectRows';
import { Scribble } from '@/components/Scribble';
import { StackTabs } from '@/components/StackTabs';
import { StoreWheel } from '@/components/StoreWheel';
import { Words } from '@/components/Words';
import { experience, profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { stores } from '@/content/stores';
import { asset } from '@/lib/site';

const pad = (value: number) => String(value).padStart(2, '0');

export default function Home() {
  const [first, last] = profile.name.split(' ');

  return (
    <>
      <div className="opening">
        <section className="hero" id="inicio" aria-labelledby="hero-titulo" data-tone="light">
          <HeroOrbit />
          <div className="hero-copy">
            <h1 id="hero-titulo">
              <span className="hero-line">{first}</span>{' '}
              <span className="hero-line">
                {last}
                <Scribble />
              </span>
            </h1>
            <p className="mono hero-role">
              {profile.role}
              <br />
              {profile.focus.join(' + ')}
            </p>
            <ul className="hero-links mono">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <Icon name="linkedin" size={12} /> LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <Icon name="github" size={14} /> GitHub ↗
                </a>
              </li>
              <li>
                <a href={asset(profile.resume)} download>
                  <Icon name="download" size={14} /> Currículo
                </a>
              </li>
            </ul>
          </div>
          <div className="hero-side mono">
            <p>
              <i className="status-dot" aria-hidden="true" /> Disponível para
              <br />
              oportunidades
            </p>
            <a href="#sobre">Desliza ↓</a>
          </div>
        </section>

        <section className="manifesto" aria-labelledby="manifesto-titulo" data-tone="dark">
          <span className="tone-lead" data-tone="dark" />
          <span className="anchor anchor-open" id="sobre" />
          <ExpandScene
            className="expand-manifesto"
            title={
              <h2 id="manifesto-titulo" className="display">
                <span className="expand-line is-first">
                  <Words text="Construo" /> <span data-slot />
                </span>{' '}
                <span className="expand-line">
                  <Words text="com código," start={1} />
                </span>{' '}
                <span className="expand-line">
                  <Words text="penso como" start={3} />
                </span>{' '}
                <span className="expand-line">
                  <Words text="usuário" start={5} />
                  <span className="word dot">.</span>
                </span>
              </h2>
            }
            media={
              <div className="portrait-scene">
                <Image src={portrait} alt="" sizes="100vw" />
              </div>
            }
          >
            <div className="about">
              <h2 className="title rise">Sobre mim</h2>
              <p className="rise">
                Sou desenvolvedor front-end e gosto de transformar problemas complexos em interfaces simples, eficientes e
                acessíveis. Trabalho principalmente com React, Next.js, TypeScript e JavaScript.
              </p>
              <p className="rise">
                Hoje sou estagiário em uma agência especializada em Shopify, onde desenvolvo e personalizo lojas com atenção a
                performance, conversão e aos detalhes que fazem uma loja vender melhor.
              </p>
              <dl className="numbers rise">
                <div>
                  <dt>lojas Shopify</dt>
                  <dd>{pad(stores.length)}</dd>
                </div>
                <div>
                  <dt>projetos no ar</dt>
                  <dd>{pad(projects.length)}</dd>
                </div>
                <div>
                  <dt>formações</dt>
                  <dd>03</dd>
                </div>
              </dl>
            </div>
          </ExpandScene>
        </section>
      </div>

      <section className="stores" id="lojas" aria-labelledby="lojas-titulo" data-tone="dark">
        <div className="stores-head margin">
          <h2 id="lojas-titulo" className="display" data-reveal>
            <Words text={`${stores.length} lojas Shopify`} />
          </h2>
          <div className="reveal">
            <p>
              Como front-end em uma agência especializada em Shopify, desenvolvo e personalizo temas em Liquid para marcas
              brasileiras, sempre junto com o time.
            </p>
            <p className="mono">Os cases são publicados pela agência e mostram resultados do time como um todo.</p>
          </div>
        </div>
        <StoreWheel />
      </section>

      <section className="sheet stack" id="stack" aria-labelledby="stack-titulo" data-tone="light">
        <ExpandScene
          className="expand-stack"
          title={
            <h2 id="stack-titulo" className="title">
              <span className="expand-left">
                <Words text="Minha" />
              </span>{' '}
              <span data-slot />{' '}
              <span className="expand-right">
                <Words text="stack" start={1} />
              </span>
            </h2>
          }
          media={<CodeWindow />}
        >
          <StackTabs />
        </ExpandScene>
      </section>

      <section className="sheet projects" id="projetos" aria-labelledby="projetos-titulo" data-tone="light">
        <div className="projects-head margin">
          <h2 id="projetos-titulo" className="display" data-reveal>
            <Words text="Projetos" />
          </h2>
          <p className="reveal">Ideias minhas, do rascunho ao deploy. Cada case conta o contexto, a solução e o que aprendi.</p>
        </div>
        <ProjectPanels />
        <div className="more margin">
          <h3 className="title reveal">Mais projetos</h3>
          <ProjectRows />
        </div>
      </section>

      <section className="journey margin" id="trajetoria" aria-labelledby="trajetoria-titulo" data-tone="light">
        <h2 id="trajetoria-titulo" className="title" data-reveal>
          <Words text="De onde eu venho" />
        </h2>
        <ol className="rows">
          {experience.map((item, index) => (
            <li key={item.title} className="reveal">
              <div>
                <span className="row-index mono">{index + 1}</span>
                <h3 className="row-title">{item.title}</h3>
                <div className="row-text">
                  <span className="mono">
                    {item.period} · {item.place}
                  </span>
                  {item.text}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="contact" id="contato" aria-labelledby="contato-titulo" data-tone="dark">
        <div className="contact-grid margin">
          <h2 id="contato-titulo" data-reveal>
            <Words text="Tem uma ideia? Vamos tirar do papel." />
          </h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
