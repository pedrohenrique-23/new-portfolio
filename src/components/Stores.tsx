import Image from 'next/image';

import { stores } from '@/content/stores';

import { Icon } from './Icon';

const pad = (value: number) => String(value).padStart(2, '0');

export function Stores() {
  const hasCase = stores.some((store) => store.caseUrl);

  return (
    <section className="section" id="lojas" aria-labelledby="lojas-titulo">
      <div className="stores-heading reveal">
        <div className="section-heading">
          <p className="eyebrow">02 / Lojas Shopify</p>
          <h2 id="lojas-titulo">
            {pad(stores.length)} lojas em que
            <br />
            <em>trabalhei.</em>
          </h2>
        </div>
        <p className="stores-intro">
          Como front-end em uma agência especializada em Shopify, desenvolvo e personalizo temas em Liquid para marcas
          brasileiras, sempre junto com o time.
        </p>
      </div>

      <ul className="store-grid reveal">
        {stores.map((store, index) => (
          <li key={store.name} className="store-card">
            <div className="store-media">
              <Image src={store.image} alt="" sizes="(max-width: 640px) 92vw, (max-width: 1200px) 30vw, 240px" placeholder="blur" />
              <span className="store-index" aria-hidden="true">
                {pad(index + 1)}
              </span>
            </div>
            <div className="store-body">
              <h3>
                <a href={store.url} target="_blank" rel="noopener noreferrer" className="stretched-link">
                  {store.name}
                  <span className="sr-only"> (abre a loja em nova aba)</span>
                </a>
              </h3>
              <p>{store.segment}</p>
              {store.contributions && store.contributions.length > 0 && (
                <ul className="store-contributions">
                  {store.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <div className="store-footer">
                <span className="store-platform">{store.platform}</span>
                {store.caseUrl ? (
                  <a className="store-case" href={store.caseUrl} target="_blank" rel="noopener noreferrer">
                    Case <Icon name="arrowUpRight" size={14} />
                    <span className="sr-only"> de {store.name} no site da agência (abre em nova aba)</span>
                  </a>
                ) : (
                  <span className="store-visit" aria-hidden="true">
                    <Icon name="arrowUpRight" size={16} />
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {hasCase && (
        <p className="stores-note reveal">
          Os cases são publicados pela agência e mostram resultados do time como um todo.
        </p>
      )}
    </section>
  );
}
