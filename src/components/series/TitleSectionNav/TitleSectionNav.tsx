'use client';

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import './TitleSectionNav.css';

export interface TitleSectionNavItem {
  id: string;
  label: string;
  icon?: ReactNode;
}

interface TitleSectionNavProps {
  label: string;
  items: TitleSectionNavItem[];
}

const subscribeHash = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};
const readHash = () => window.location.hash.slice(1);
const serverHash = () => '';

/** Enlaces reales: funcionan con teclado, enlaces profundos y sin JavaScript. */
export function TitleSectionNav({ label, items }: TitleSectionNavProps) {
  const hash = useSyncExternalStore(subscribeHash, readHash, serverHash);
  const [visible, setVisible] = useState<{ id: string; hash: string } | null>(
    null
  );
  const active =
    visible?.hash === hash
      ? visible.id
      : (items.find((item) => item.id === hash)?.id ?? items[0]?.id);
  const sectionIds = items.map((item) => item.id).join('|');

  useEffect(() => {
    const ids = sectionIds.split('|');
    const visibleSections = new Map<string, Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            visibleSections.set(entry.target.id, entry.target);
          else visibleSections.delete(entry.target.id);
        }
        const hash = readHash();
        const target =
          visibleSections.get(hash) ??
          [...visibleSections.values()].sort(
            (first, second) =>
              Math.abs(first.getBoundingClientRect().top - 120) -
              Math.abs(second.getBoundingClientRect().top - 120)
          )[0];
        if (target) setVisible({ id: target.id, hash });
      },
      { rootMargin: '-120px 0px -55% 0px', threshold: 0 }
    );
    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => {
      observer.disconnect();
    };
  }, [sectionIds]);

  return (
    <nav className="title-section-nav" aria-label={label}>
      {items.map(({ id, label: itemLabel, icon }) => (
        <a
          key={id}
          href={`#${id}`}
          className="title-section-nav__link"
          aria-current={active === id ? 'location' : undefined}
          onClick={() => setVisible({ id, hash: id })}
        >
          {icon && <span aria-hidden="true">{icon}</span>}
          <span>{itemLabel}</span>
        </a>
      ))}
    </nav>
  );
}
