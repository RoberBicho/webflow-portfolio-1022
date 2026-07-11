import { Picture } from './Picture';
import styles from './ReferencesSlider.module.css';

export type Reference = {
  quote: string;
  author: string;
  stars: number;
};

/** Tarjeta individual de referencia (← .eslide). */
export function ReferenceCard({ quote, author, stars }: Reference) {
  return (
    <div className={styles.slide}>
      <div className={styles.quote}>{quote}</div>
      <h2 className={styles.author}>{author}</h2>
      <div className={styles.stars} role="img" aria-label={`${stars} de 5 estrellas`}>
        {Array.from({ length: stars }).map((_, i) => (
          <Picture key={i} src="/assets/img/star.png" alt="" width={26} aria-hidden="true" />
        ))}
      </div>
    </div>
  );
}
