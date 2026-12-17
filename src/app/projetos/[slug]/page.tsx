import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { DeviceFrame } from '@/components/DeviceFrame';
import { Gallery } from '@/components/Gallery';
import { Icon } from '@/components/Icon';
import { ProjectLinks } from '@/components/ProjectLinks';
import { getProject, projects } from '@/content/projects';
import { siteUrl } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `${siteUrl}/projetos/${project.slug}/`;
  return {
    title: `${project.title}: ${project.kind}`,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: project.title,
      description: project.summary,
      images: [{ url: project.cover.src.src, width: project.cover.src.width, height: project.cover.src.height, alt: project.cover.alt }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="case">
      <header className="case-hero">
        <Link href="/#projetos" className="back-link">
          <Icon name="arrowLeft" /> Todos os projetos
        </Link>
        <p className="eyebrow">{project.kind}</p>
        <h1>{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
        <ProjectLinks project={project} size="lg" />
        <dl className="case-meta">
          <div>
            <dt>Tipo</dt>
            <dd>{project.kind}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.stack.join(', ')}</dd>
          </div>
          {project.liveUrl && (
            <div>
              <dt>Online em</dt>
              <dd>{new URL(project.liveUrl).host}</dd>
            </div>
          )}
        </dl>
      </header>

      <div className="case-cover">
        <DeviceFrame image={project.cover} url={project.liveUrl} sizes="(max-width: 1200px) 92vw, 1200px" priority />
      </div>

      <section className="case-section case-story">
        <div className="reveal">
          <p className="eyebrow">Contexto</p>
          <p className="case-lead">{project.context}</p>
        </div>
        <div className="reveal">
          <p className="eyebrow">Solução</p>
          <p className="case-lead">{project.solution}</p>
        </div>
      </section>

      <section className="case-section" aria-labelledby="destaques">
        <div className="section-heading reveal">
          <p className="eyebrow">Destaques técnicos</p>
          <h2 id="destaques">
            O que vale
            <br />
            <em>olhar de perto.</em>
          </h2>
        </div>
        <ol className="highlights reveal">
          {project.highlights.map((item, position) => (
            <li key={item.title}>
              <span>{String(position + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {project.gallery.length > 1 && (
        <section className="case-section section-soft" aria-labelledby="galeria">
          <div className="section-heading reveal">
            <p className="eyebrow">Galeria · {String(project.gallery.length).padStart(2, '0')} telas</p>
            <h2 id="galeria">
              Veja o projeto
              <br />
              <em>por dentro.</em>
            </h2>
          </div>
          <Gallery images={project.gallery} title={project.title} url={project.liveUrl} />
        </section>
      )}

      {project.learnings && (
        <section className="case-section case-learnings reveal" aria-labelledby="aprendizados">
          <p className="eyebrow" id="aprendizados">
            Aprendizados
          </p>
          <ul>
            {project.learnings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      <nav className="case-next" aria-label="Próximo projeto">
        <Link href={`/projetos/${next.slug}/`}>
          <span className="eyebrow">Próximo projeto</span>
          <strong>
            {next.title} <Icon name="arrowRight" size={28} />
          </strong>
          <span>{next.tagline}</span>
        </Link>
      </nav>
    </article>
  );
}
