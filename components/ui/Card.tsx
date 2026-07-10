import { Picture } from './Picture';
import styles from './Card.module.css';

type CardProps = {
  icon: string;
  iconWidth?: number;
  title: string;
  text: string;
  tags: string;
};

/**
 * Tarjeta de la home ("Qué puedo ofrecer"). Porta el bloque `.div-block-9` de
 * Webflow: icono, título, descripción y una franja de etiquetas entre líneas.
 */
export function Card({ icon, iconWidth = 70, title, text, tags }: CardProps) {
  return (
    <div className={styles.card}>
      <Picture src={icon} alt="" width={iconWidth} className={styles.icon} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{text}</p>
      <div className={styles.divider} />
      <div className={styles.tags}>{tags}</div>
      <div className={styles.divider} />
    </div>
  );
}
