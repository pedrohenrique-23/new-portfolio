'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, type CSSProperties } from 'react';

import { projects } from '@/content/projects';
import { clamp, motionEnabled, onScrollFrame } from '@/lib/motion';

import { Icon } from './Icon';

const featured = projects.filter((project) => project.featured);

/** Projetos em destaque: painéis de tela cheia que se empilham. */
export function ProjectPanels() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || !motionEnabled()) return;
    const panels = [...root.current.querySelectorAll<HTMLElement>('.panel')];
    return onScrollFrame(() => {
      const height = window.innerHeight;
      panels.forEach((panel, index) => {
        const next = panels[index + 1];
        const covered = next ? clamp(1 - next.getBoundingClientRect().top / height) : 0;
        panel.style.setProperty('--covered', covered.toFixed(3));
      });
    });
  }, []);

  return (
    <div ref={root} className="panels">
      {featured.map((project) => {
        const shots = project.gallery.filter((image) => image.device !== 'mobile').slice(0, 4);
        return (
          <article
            key={project.slug}
            className="panel"
            data-tone={project.theme.text === '#f3fff6' ? 'dark' : 'light'}
            style={{ '--panel': project.theme.background, '--panel-text': project.theme.text, '--panel-button': project.theme.button } as CSSProperties}
          >
            <div className="panel-inner">
              <div className={`panel-shots${shots.length === 1 ? ' is-single' : ''}`} aria-hidden="true">
                {shots.map((image, index) => (
                  <div key={image.alt} className="panel-shot reveal" style={{ '--i': index } as CSSProperties}>
                    <Image src={image.src} alt="" sizes={shots.length === 1 ? '60vw' : '28vw'} />
                  </div>
                ))}
              </div>
              <div className="panel-body">
                <p className="mono reveal">{project.kind}</p>
                <h3 className="reveal">{project.title}</h3>
                <p className="panel-text reveal">{project.tagline}</p>
                <Link className="button panel-button reveal" href={`/projetos/${project.slug}/`} data-label={project.title}>
                  Ver case <span className="sr-only">{project.title}</span>
                  <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
