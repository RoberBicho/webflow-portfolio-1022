import styles from './SectionHeader.module.css';

type SectionHeaderProps = {
  /** Versalita mono superior (categoría/sección). */
  eyebrow?: string;
  title: string;
  /** Subtítulo/lede opcional bajo el título. */
  kicker?: string;
  as?: 'h1' | 'h2';
  align?: 'start' | 'center';
  onDeep?: boolean;
};

/**
 * Cabecera de sección reutilizable (eyebrow + título + kicker) — unifica los
 * encabezados de todas las páginas del sistema 002 (contract: component-inventory).
 */
export function SectionHeader({
  eyebrow,
  title,
  kicker,
  as: Tag = 'h2',
  align = 'start',
  onDeep = false,
}: SectionHeaderProps) {
  return (
    <header
      className={`${styles.head} ${align === 'center' ? styles.center : ''} ${
        onDeep ? styles.onDeep : ''
      }`}
    >
      {eyebrow && <p className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</p>}
      <Tag className={styles.title}>{title}</Tag>
      {kicker && <p className={styles.kicker}>{kicker}</p>}
    </header>
  );
}
