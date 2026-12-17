import { profile } from '@/content/profile';

export function Footer() {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <span>Feito com Next.js e TypeScript</span>
      <a href="#conteudo">Voltar ao topo ↑</a>
    </footer>
  );
}
