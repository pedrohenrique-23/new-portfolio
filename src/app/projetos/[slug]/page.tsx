import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Gallery } from '@/components/Gallery';
import { Icon } from '@/components/Icon';
import { ProjectLinks } from '@/components/ProjectLinks';
import { Words } from '@/components/Words';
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
    <article className="case" data-tone="light">
      <header className="case-hero margin">
        <Link href="/#projetos" className="back-link mono">
          <Icon name="arrowLeft" size={14} /> Todos os projetos
        </Link>
        <h1 className="display" data-reveal>
          <Words text={project.title} />
        </h1>
        <dl className="case-meta mono">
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
        <div className="case-cover">
          <Image src={project.cover.src} alt={project.cover.alt} sizes="92vw" priority />
        </div>
      </header>

      <section className="case-story margin" aria-labelledby="resumo">
        <div className="reveal">
          <h2 id="resumo">{project.summary}</h2>
          <ProjectLinks project={project} />
        </div>
        <div className="reveal">
          <h3 className="mono">Contexto</h3>
          <p>{project.context}</p>
          <h3 className="mono">Solução</h3>
          <p>{project.solution}</p>
        </div>
      </section>

      <section className="margin case-block" aria-labelledby="destaques">
        <h2 id="destaques" className="title" data-reveal>
          <Words text="Olhando de perto" />
        </h2>
        <ol className="rows">
          {project.highlights.map((item, position) => (
            <li key={item.title} className="reveal">
              <div>
                <span className="row-index mono">{position + 1}</span>
                <h3 className="row-title">{item.title}</h3>
                <p className="row-text">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {project.gallery.length > 1 && (
        <section className="margin case-block" aria-labelledby="galeria">
          <h2 id="galeria" className="title" data-reveal>
            <Words text="Por dentro" />
          </h2>
          <Gallery images={project.gallery} title={project.title} url={project.liveUrl} />
        </section>
      )}

      {project.learnings && (
        <section className="margin case-block case-learnings" aria-labelledby="aprendizados">
          <h2 id="aprendizados" className="mono">
            O que aprendi
          </h2>
          <ul>
            {project.learnings.map((item) => (
              <li key={item} className="reveal">
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="case-next margin" aria-label="Próximo projeto">
        <Link href={`/projetos/${next.slug}/`} data-label={next.title}>
          <span>
            <span className="mono">Próximo projeto</span>
            <strong className="title">{next.title}</strong>
          </span>
          <Image src={next.cover.src} alt="" sizes="(max-width: 700px) 92vw, 32vw" />
        </Link>
      </nav>
    </article>
  );
}
