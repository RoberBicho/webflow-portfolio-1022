import type { CSSProperties } from 'react';
import styles from './Card.module.css';

type CardProps = {
  /** Orden mostrado como índice editorial (01, 02, 03…). */
  index?: number;
  icon?: string;
  iconWidth?: number;
  title: string;
  text: string;
  /** Conjunto contenido de etiquetas (máx. 4 — component-inventory). */
  tags?: string[];
};

/**
 * Tarjeta de "Qué puedo ofrecer" (sistema 002). Presenta un índice editorial,
 * título, descripción y hasta 4 etiquetas contenidas. Estados hover (elevar +
 * borde ámbar) y focus vía tokens.
 */
export function Card({ index, icon, iconWidth = 44, title, text, tags = [] }: CardProps) {
  const shownTags = tags.slice(0, 4);
  return (
    <article className={styles.card}>
      <div className={styles.head}>
        {index != null && (
          <span className={styles.index} aria-hidden="true">
            {String(index).padStart(2, '0')}
          </span>
        )}
        {icon && (
          <span
            className={styles.icon}
            aria-hidden="true"
            style={
              {
                '--icon-url': `url(${icon})`,
                width: iconWidth,
                height: iconWidth,
              } as CSSProperties
            }
          />
        )}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{text}</p>
      {shownTags.length > 0 && (
        <ul className={styles.tags}>
          {shownTags.map((t) => (
            <li key={t} className={styles.tag}>
              {t}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
