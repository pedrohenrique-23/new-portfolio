import { Fragment, type CSSProperties } from 'react';

/** Quebra o texto em palavras que entram desfocadas, uma depois da outra. */
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  return text.split(' ').map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      {index > 0 && ' '}
      <span className="word" style={{ '--i': start + index } as CSSProperties}>
        {word}
      </span>
    </Fragment>
  ));
}
