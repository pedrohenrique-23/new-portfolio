import type { ReactNode } from 'react';

const K = ({ children }: { children: ReactNode }) => <b>{children}</b>;
const S = ({ children }: { children: ReactNode }) => <em>{children}</em>;

const liquid: ReactNode[] = [
  <><K>{'{% liquid'}</K></>,
  <>{'  '}<K>assign</K> product = section.settings.product</>,
  <><K>{'%}'}</K></>,
  <>&nbsp;</>,
  <>&lt;<K>product-card</K> class=<S>"card"</S>&gt;</>,
  <>{'  {{ product.featured_image'}</>,
  <>{'     | image_url: '}<K>width</K>: 800</>,
  <>{'     | image_tag: '}<K>loading</K>: <S>'lazy'</S>{' }}'}</>,
  <>{'  '}&lt;h3&gt;{'{{ product.title }}'}&lt;/h3&gt;</>,
  <>{'  '}&lt;span&gt;{'{{ product.price | money }}'}&lt;/span&gt;</>,
  <>&lt;/<K>product-card</K>&gt;</>,
];

const react: ReactNode[] = [
  <><K>export function</K> Vitrine({'{ produtos }'}) {'{'}</>,
  <>{'  '}<K>return</K> (</>,
  <>{'    '}&lt;ul className=<S>"grid"</S>&gt;</>,
  <>{'      {produtos.'}<K>map</K>((item) ={'> ('}</>,
  <>{'        '}&lt;Card key={'{item.id}'} {'{...item}'} /&gt;</>,
  <>{'      ))}'}</>,
  <>{'    '}&lt;/ul&gt;</>,
  <>{'  );'}</>,
  <>{'}'}</>,
];

const Pane = ({ name, lines }: { name: string; lines: ReactNode[] }) => (
  <div className="code-pane">
    <p>{name}</p>
    <ol>
      {lines.map((line, index) => (
        <li key={index}>{line}</li>
      ))}
    </ol>
  </div>
);

/** Editor desenhado em CSS. O tamanho do texto acompanha a largura da caixa. */
export function CodeWindow() {
  return (
    <div className="code" aria-hidden="true">
      <div className="code-inner">
        <Pane name="product-card.liquid" lines={liquid} />
        <Pane name="Vitrine.tsx" lines={react} />
      </div>
    </div>
  );
}
