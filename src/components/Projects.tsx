'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import { kinds, projects, type Project, type ProjectKind } from '@/content/projects';

import { DeviceFrame } from './DeviceFrame';
import { Icon } from './Icon';
import { ProjectLinks } from './ProjectLinks';

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`featured-project reveal${index % 2 ? ' is-reversed' : ''}`}>
      <Link href={`/projetos/${project.slug}/`} className="featured-media" tabIndex={-1} aria-hidden="true">
        <DeviceFrame image={project.cover} url={project.liveUrl} sizes="(max-width: 900px) 92vw, 58vw" priority={index === 0} />
      </Link>
      <div className="featured-body">
        <p className="eyebrow">
          <span>{String(index + 1).padStart(2, '0')}</span> {project.kind}
        </p>
        <h3>
          <Link href={`/projetos/${project.slug}/`}>{project.title}</Link>
        </h3>
        <p className="featured-tagline">{project.tagline}</p>
        <ul className="tag-list" aria-label="Tecnologias">
          {project.stack.slice(0, 4).map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="featured-actions">
          <Link className="button button-primary" href={`/projetos/${project.slug}/`}>
            Ver case <Icon name="arrowRight" />
          </Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card-media">
        <Image src={project.cover.src} alt="" sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 30vw" placeholder="blur" />
      </div>
      <div className="project-card-body">
        <p className="eyebrow">{project.kind}</p>
        <h3>
          <Link href={`/projetos/${project.slug}/`} className="stretched-link">
            {project.title}
          </Link>
        </h3>
        <p>{project.tagline}</p>
        <div className="project-card-footer">
          <ProjectLinks project={project} />
          <span className="card-arrow" aria-hidden="true">
            <Icon name="arrowRight" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectKind | 'Todos'>('Todos');
  const available = useMemo(() => kinds.filter((kind) => others.some((project) => project.kind === kind)), []);
  const visible = filter === 'Todos' ? others : others.filter((project) => project.kind === filter);

  return (
    <section className="section section-soft" id="projetos" aria-labelledby="projetos-titulo">
      <div className="section-heading reveal">
        <p className="eyebrow">03 / Projetos pessoais</p>
        <h2 id="projetos-titulo">
          Ideias que ganharam
          <br />
          <em>forma na tela.</em>
        </h2>
      </div>

      <div className="featured-list">
        {featured.map((project, index) => (
          <FeaturedProject key={project.slug} project={project} index={index} />
        ))}
      </div>

      <div className="more-projects">
        <div className="more-heading reveal">
          <h3>Mais projetos</h3>
          {available.length > 1 && (
            <div className="filter" role="group" aria-label="Filtrar por tipo">
              {(['Todos', ...available] as const).map((kind) => (
                <button key={kind} type="button" aria-pressed={filter === kind} onClick={() => setFilter(kind)}>
                  {kind}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="project-grid reveal" aria-live="polite">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
