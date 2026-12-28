'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { projects } from '@/content/projects';
import { lerp, motionEnabled } from '@/lib/motion';

const others = projects.filter((project) => !project.featured);

/** Lista dos demais projetos com uma prévia que segue o cursor. */
export function ProjectRows() {
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const pointer = useRef({ x: 0, y: 0, left: 0, top: 0 });

  useEffect(() => {
    if (active === null || !motionEnabled()) return;
    let frame = 0;
    const tick = () => {
      const point = pointer.current;
      point.left = lerp(point.left, point.x, 0.14);
      point.top = lerp(point.top, point.y, 0.14);
      if (preview.current) preview.current.style.translate = `${point.left}px ${point.top}px`;
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <div
      className="project-rows"
      onPointerMove={(event) => Object.assign(pointer.current, { x: event.clientX, y: event.clientY })}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="rows">
        {others.map((project, index) => (
          <li key={project.slug} className="reveal">
            <Link
              href={`/projetos/${project.slug}/`}
              data-label={project.title}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'mouse') return;
                if (active === null) Object.assign(pointer.current, { x: event.clientX, y: event.clientY, left: event.clientX, top: event.clientY });
                setActive(index);
              }}
            >
              <span className="row-index mono">{featuredCount + index + 1}</span>
              <span className="row-title">{project.title}</span>
              <Image className="row-thumb" src={project.cover.src} alt="" sizes="90vw" />
              <span className="row-text">
                <span className="mono">{project.kind}</span>
                {project.tagline}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={preview} className="row-preview" data-on={active !== null || undefined} aria-hidden="true">
        {others.map((project, index) => (
          <Image key={project.slug} src={project.cover.src} alt="" sizes="380px" data-active={active === index || undefined} />
        ))}
      </div>
    </div>
  );
}

const featuredCount = projects.length - others.length;
