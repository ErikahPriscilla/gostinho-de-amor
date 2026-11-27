import styles from "./Foto.module.css";

/**
 * Foto que NUNCA é cortada.
 * - A moldura tem proporção fixa (cards da mesma lista ficam iguais).
 * - A foto aparece inteira dentro dela (object-fit: contain).
 * - O espaço que sobrar fica com fundo liso, no creme do site.
 */
export default function Foto({ src, alt = "", proporcao = "1 / 1", className = "" }) {
  return (
    <div className={`${styles.moldura} ${className}`} style={{ aspectRatio: proporcao }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image entra quando as fotos vierem do Vercel Blob */}
      <img src={src} alt={alt} className={styles.imagem} loading="lazy" />
    </div>
  );
}
