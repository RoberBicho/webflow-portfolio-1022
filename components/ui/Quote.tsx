import styles from './Quote.module.css';

export type Quote = {
  quote: string;
  author: string;
  /** Cargo o relación (p. ej. "COO at GBTEC"). */
  role?: string;
};

/** Cita editorial individual (serif) con autoría — sin puntuación de estrellas. */
export function QuoteCard({ quote, author, role }: Quote) {
  return (
    <figure className={styles.card}>
      <blockquote className={styles.quote}>{quote}</blockquote>
      <figcaption className={styles.by}>
        <span className={styles.author}>{author}</span>
        {role && <span className={styles.role}>{role}</span>}
      </figcaption>
    </figure>
  );
}

/**
 * Lista de citas editoriales (sistema 002) — sustituye al carrusel con
 * estrellas `ReferencesSlider`/`ReferenceCard` (FR-006, data-model §6).
 */
export function QuoteList({ quotes }: { quotes: Quote[] }) {
  return (
    <div className={styles.grid}>
      {quotes.map((q) => (
        <QuoteCard key={q.author} {...q} />
      ))}
    </div>
  );
}
