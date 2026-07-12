import type { ReactNode } from 'react';
import styles from './HeroVideo.module.css';

/**
 * Vídeo de fondo autoalojado del hero (sistema 002). Reproduce el
 * `.w-background-video` original (autoplay en bucle, silenciado, `playsInline`,
 * póster local) y superpone una capa de petróleo con degradado sobre la que se
 * componen los `children` (titular + roles + cifras). La capa garantiza
 * contraste AA del texto claro sobre el vídeo.
 */
export function HeroVideo({ children }: { children: ReactNode }) {
  return (
    <div className={styles.hero}>
      <video
        className={styles.video}
        autoPlay
        loop
        muted
        playsInline
        poster="/assets/video/hero-poster.jpg"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/assets/video/hero-video.mp4" type="video/mp4" />
        <source src="/assets/video/hero-video.webm" type="video/webm" />
      </video>
      <div className={styles.veil} aria-hidden="true" />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
