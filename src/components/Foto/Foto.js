import styles from "./Foto.module.css";

/**
 * Foto que NUNCA é cortada.
 * - A moldura tem proporção fixa (cards da mesma lista ficam iguais).
 * - A foto aparece inteira dentro dela (object-fit: contain).
 * - O espaço que sobra é preenchido pela mesma foto, desfocada,
 *   para não ficar uma faixa vazia em volta.
 */
export default function Foto({ src, alt = "", proporcao = "1 / 1", className = "" }) {
  return (
    <div
      className={`${styles.moldura} ${className}`}
      // A variável CSS --foto leva o caminho da imagem para o fundo desfocado
      style={{ aspectRatio: proporcao, "--foto": `url("${src}")` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image entra quando as fotos vierem do Vercel Blob */}
      <img src={src} alt={alt} className={styles.imagem} loading="lazy" />
    </div>
  );
}
