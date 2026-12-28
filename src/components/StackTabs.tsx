'use client';

import Link from 'next/link';
import { useState, type KeyboardEvent } from 'react';

import { stack } from '@/content/profile';
import { projects } from '@/content/projects';
import { stores } from '@/content/stores';

import { Icon } from './Icon';

const usedIn = (group: (typeof stack)[number]) => {
  const items = projects
    .filter((project) => project.stack.some((tech) => group.items.includes(tech)))
    .slice(0, 4)
    .map((project) => ({ label: project.title, href: `/projetos/${project.slug}/` }));
  return group.items.includes('Shopify') ? [{ label: `${stores.length} lojas Shopify`, href: '/#lojas' }, ...items] : items;
};

export function StackTabs() {
  const [active, setActive] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + stack.length) % stack.length;
    setActive(next);
    event.currentTarget.querySelectorAll('button')[next].focus();
  };

  return (
    <div className="tabs">
      <div className="tabs-list mono" role="tablist" aria-label="Áreas da stack" onKeyDown={onKeyDown}>
        {stack.map((group, index) => (
          <button
            key={group.group}
            type="button"
            role="tab"
            id={`aba-${index}`}
            aria-selected={index === active}
            aria-controls={`painel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {group.group}
          </button>
        ))}
      </div>
      {stack.map((group, index) => (
        <div key={group.group} className="tabs-panel" role="tabpanel" id={`painel-${index}`} aria-labelledby={`aba-${index}`} hidden={index !== active}>
          <div>
            <h3>{group.group}</h3>
            <p>{group.text}</p>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="tabs-used mono">
            <p>Usei em</p>
            <ul>
              {usedIn(group).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} data-label={item.label}>
                    {item.label} <Icon name="arrowUpRight" size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
