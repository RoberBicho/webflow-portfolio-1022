import type { ReactNode } from 'react';
import styles from './HeroVideo.module.css';

/**
 * Vídeo de fondo autoalojado del hero, sin jQuery ni el runtime de Webflow.
 * Reproduce el `.w-background-video` original: autoplay en bucle, silenciado y
 * `playsInline`, con póster local. Los `children` se renderizan sobre el
 * overlay tintado (`.hero-overlay-block`, definido en legacy-ui.css).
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
      <div className={`${styles.overlay} hero-overlay-block`}>{children}</div>
    </div>
  );
}
