import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="not-found margin" data-tone="light">
      <p className="mono">Erro 404</p>
      <h1 className="display">Página não encontrada</h1>
      <Link className="button button-black" href="/">
        Voltar ao início
      </Link>
    </section>
  );
}
