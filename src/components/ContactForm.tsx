'use client';

import { useState, type FormEvent } from 'react';

import { profile } from '@/content/profile';

import { Icon } from './Icon';

const topics = ['Vaga de emprego', 'Loja Shopify', 'Site ou landing page', 'Sistema web', 'Outro'];

/** Monta a mensagem e abre o WhatsApp. Nada é enviado nem guardado pelo site. */
export function ContactForm() {
  const [topic, setTopic] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [`Olá, Pedro! Sou ${data.get('nome')}.`, topic && `Assunto: ${topic}`, String(data.get('mensagem') ?? '')];
    window.open(`${profile.whatsapp}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="form reveal" onSubmit={submit}>
      <label>
        Seu nome
        <input name="nome" autoComplete="name" required />
      </label>
      <fieldset>
        <legend>Sobre o que vamos falar?</legend>
        {topics.map((item) => (
          <label key={item} className="choice">
            <input type="radio" name="assunto" value={item} checked={topic === item} onChange={() => setTopic(item)} />
            <span>{item}</span>
          </label>
        ))}
      </fieldset>
      <label>
        Me conta um pouco mais
        <textarea name="mensagem" rows={2} required />
      </label>
      <div className="form-actions">
        <button type="submit" className="button button-lime">
          <Icon name="whatsapp" size={16} /> Continuar no WhatsApp
        </button>
        <a className="button button-line" href={`mailto:${profile.email}`}>
          <Icon name="mail" size={16} /> Enviar e-mail
        </a>
      </div>
      <p className="form-note mono">A mensagem abre pronta no WhatsApp. O site não guarda seus dados.</p>
    </form>
  );
}
