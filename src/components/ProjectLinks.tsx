import type { Project } from '@/content/projects';

import { Icon } from './Icon';

export function ProjectLinks({ project, size = 'sm' }: { project: Project; size?: 'sm' | 'lg' }) {
  if (!project.liveUrl && !project.repoUrl) return null;
  const className = size === 'lg' ? 'button' : 'chip-link';
  return (
    <div className="project-links">
      {project.liveUrl && (
        <a className={`${className} ${size === 'lg' ? 'button-primary' : ''}`} href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          Ver site <Icon name="arrowUpRight" size={size === 'lg' ? 18 : 14} />
          <span className="sr-only"> de {project.title} (abre em nova aba)</span>
        </a>
      )}
      {project.repoUrl && (
        <a className={`${className} ${size === 'lg' ? 'button-ghost' : ''}`} href={project.repoUrl} target="_blank" rel="noopener noreferrer">
          <Icon name="github" size={size === 'lg' ? 18 : 14} /> Código
          <span className="sr-only"> de {project.title} no GitHub (abre em nova aba)</span>
        </a>
      )}
    </div>
  );
}
