import styles from './RecordList.module.css';

export type Discipline = 'deporte' | 'negocio' | 'formacion';

export type RecordEntry = {
  /** Año o rango ("2022→", "2012–2018", "HOY"). */
  period: string;
  /** Hito. */
  title: string;
  /** Subtexto opcional. */
  detail?: string;
  discipline: Discipline;
};

const DISCIPLINE_LABEL: Record<Discipline, string> = {
  deporte: 'Deporte',
  negocio: 'Negocio',
  formacion: 'Formación',
};

/** Una fila de la hoja de récords: periodo · hito · disciplina. */
function RecordRow({ period, title, detail, discipline }: RecordEntry) {
  return (
    <li className={styles.row}>
      <span className={styles.period}>{period}</span>
      <span className={styles.main}>
        <span className={styles.title}>{title}</span>
        {detail && <span className={styles.detail}>{detail}</span>}
      </span>
      <span className={`${styles.tag} ${styles[discipline]}`}>{DISCIPLINE_LABEL[discipline]}</span>
    </li>
  );
}

/**
 * Hoja de récords (sistema 002) — sustituye a las barras de progreso
 * porcentuales (FR-006). Presenta hitos como filas periodo · hito · disciplina.
 */
export function RecordList({ entries }: { entries: RecordEntry[] }) {
  return (
    <ul className={styles.list}>
      {entries.map((e) => (
        <RecordRow key={e.period + e.title} {...e} />
      ))}
    </ul>
  );
}
