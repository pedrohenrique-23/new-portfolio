import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section not-found">
      <p className="eyebrow">Erro 404</p>
      <h1>
        Página não <em>encontrada.</em>
      </h1>
      <Link className="button button-primary" href="/">
        Voltar ao início
      </Link>
    </section>
  );
}
