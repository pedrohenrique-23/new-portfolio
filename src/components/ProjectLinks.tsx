import type { Project } from '@/content/projects';

import { Icon } from './Icon';

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.repoUrl) return null;
  return (
    <div className="project-links">
      {project.liveUrl && (
        <a className="button button-black" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          Ver site <Icon name="arrowUpRight" size={16} />
          <span className="sr-only"> de {project.title} (abre em nova aba)</span>
        </a>
      )}
      {project.repoUrl && (
        <a className="button button-line" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
          <Icon name="github" size={16} /> Código
          <span className="sr-only"> de {project.title} no GitHub (abre em nova aba)</span>
        </a>
      )}
    </div>
  );
}
