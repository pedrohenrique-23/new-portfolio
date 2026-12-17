import Image from 'next/image';

import { Icon } from '@/components/Icon';
import { Projects } from '@/components/Projects';
import { Stores } from '@/components/Stores';
import portrait from '@/assets/profile.webp';
import { experience, profile, stack } from '@/content/profile';
import { projects } from '@/content/projects';
import { stores } from '@/content/stores';
import { asset } from '@/lib/site';

const pad = (value: number) => String(value).padStart(2, '0');

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-titulo">
        <div className="hero-copy">
          <p className="hero-status">
            <span className="status-dot" aria-hidden="true" /> Disponível para oportunidades
          </p>
          <p className="hero-intro">Olá, eu sou</p>
          <h1 id="hero-titulo">
            Pedro<span>.</span>
          </h1>
          <p className="hero-role">
            {profile.role} <span>{profile.focus.join(' · ')}</span>
          </p>
          <p className="hero-description">
            Construo interfaces modernas, rápidas e acessíveis, do primeiro componente à loja que vende.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">
              Ver projetos <Icon name="arrowDown" />
            </a>
            <a className="button button-ghost" href={asset(profile.resume)} download>
              Baixar currículo <Icon name="download" />
            </a>
          </div>
          <ul className="socials" aria-label="Redes e contato">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" />
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Icon name="github" />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} aria-label="Enviar e-mail">
                <Icon name="mail" />
              </a>
            </li>
          </ul>
        </div>
        <div className="hero-visual">
          <div className="hero-glow" aria-hidden="true" />
          <Image src={portrait} alt="Foto de Pedro Silva" priority sizes="(max-width: 900px) 80vw, 40vw" />
        </div>
        <dl className="hero-proof">
          <div>
            <dt>{pad(stores.length)}</dt>
            <dd>Lojas Shopify em que trabalhei</dd>
          </div>
          <div>
            <dt>{pad(projects.length)}</dt>
            <dd>Projetos pessoais publicados</dd>
          </div>
          <div>
            <dt>03</dt>
            <dd>Formações em tecnologia</dd>
          </div>
        </dl>
      </section>

      <section className="section section-soft" id="sobre" aria-labelledby="sobre-titulo">
        <div className="about-grid">
          <div className="section-heading reveal">
            <p className="eyebrow">01 / Sobre mim</p>
            <h2 id="sobre-titulo">
              Construo com código,
              <br />
              <em>penso como usuário.</em>
            </h2>
          </div>
          <div className="about-text reveal">
            <p>
              Sou desenvolvedor front-end e gosto de transformar problemas complexos em interfaces simples, eficientes e
              acessíveis. Trabalho principalmente com <strong>React, Next.js, TypeScript e JavaScript</strong>.
            </p>
            <p>
              Hoje sou <strong>estagiário de front-end em uma agência especializada em Shopify</strong>, onde desenvolvo e
              personalizo lojas. Essa vivência ampliou meu olhar para performance, conversão, responsividade e os detalhes
              que fazem uma loja vender melhor.
            </p>
            <p>
              Antes da tecnologia, fui supervisor de telemarketing. Foi ali que aprendi a me comunicar com clareza, liderar
              e resolver problemas com calma.
            </p>
          </div>
        </div>
      </section>

      <Stores />

      <Projects />

      <section className="section" id="trajetoria" aria-labelledby="trajetoria-titulo">
        <div className="split">
          <div className="section-heading reveal">
            <p className="eyebrow">04 / Trajetória</p>
            <h2 id="trajetoria-titulo">
              Experiência
              <br />
              <em>e formação.</em>
            </h2>
          </div>
          <ol className="timeline reveal">
            {experience.map((item) => (
              <li key={item.title}>
                <span className="timeline-period">{item.period}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p className="timeline-place">{item.place}</p>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-soft" id="stack" aria-labelledby="stack-titulo">
        <div className="section-heading reveal">
          <p className="eyebrow">05 / Stack</p>
          <h2 id="stack-titulo">
            Ferramentas para
            <br />
            <em>fazer acontecer.</em>
          </h2>
        </div>
        <div className="stack-grid reveal">
          {stack.map((group) => (
            <div key={group.group} className="stack-group">
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section contact" id="contato" aria-labelledby="contato-titulo">
        <div className="contact-wrap reveal">
          <div>
            <p className="eyebrow">06 / Contato</p>
            <h2 id="contato-titulo">
              Tem uma ideia?
              <br />
              <em>Vamos tirar do papel.</em>
            </h2>
            <p>Estou aberto a conversar sobre oportunidades, projetos e experiências digitais.</p>
          </div>
          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="button button-primary">
              Enviar e-mail <Icon name="mail" />
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="button button-ghost">
              Falar pelo WhatsApp <Icon name="whatsapp" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="button button-ghost">
              LinkedIn <Icon name="linkedin" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
