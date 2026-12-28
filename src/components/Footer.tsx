import { profile } from '@/content/profile';
import { asset } from '@/lib/site';

import { Icon } from './Icon';
import { Scribble } from './Scribble';

export function Footer() {
  const [first, last] = profile.name.split(' ');
  return (
    <footer className="footer" data-tone="dark">
      <ul className="footer-links">
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <Icon name="linkedin" size={15} /> LinkedIn ↗
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={16} /> GitHub ↗
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`}>
            <Icon name="mail" size={16} /> {profile.email}
          </a>
        </li>
        <li>
          <a href={asset(profile.resume)} download>
            <Icon name="download" size={16} /> Currículo
          </a>
        </li>
      </ul>
      <p className="footer-name reveal" aria-hidden="true">
        {first}
        <br />
        <span>
          {last}
          <Scribble />
        </span>
      </p>
      <div className="footer-bar mono">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Feito com Next.js</span>
        <a href="#conteudo">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
