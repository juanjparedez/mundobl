'use client';

import './PageTitle.css';

interface PageTitleProps {
  title: string;
  level?: 1 | 2 | 3 | 4 | 5;
  subtitle?: string;
}

// h1 por defecto: es el título de la página. Con h2, /estrenos, /novedades y
// /noticias quedaban sin h1 para los buscadores.
export function PageTitle({ title, level = 1, subtitle }: PageTitleProps) {
  const HeadingTag = `h${level}` as React.ElementType;

  return (
    <div className="page-title">
      <HeadingTag className="page-title-text">{title}</HeadingTag>
      {subtitle && (
        <span
          style={{ color: 'var(--text-secondary)' }}
          className="page-subtitle"
        >
          {subtitle}
        </span>
      )}
    </div>
  );
}
