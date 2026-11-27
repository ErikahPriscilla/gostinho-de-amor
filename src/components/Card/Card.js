import Link from "next/link";
import styles from "./Card.module.css";

/**
 * Card de produto ou categoria.
 * - foto: caminho da imagem; sem foto, mostra a ilustração no bege
 * - proporcao: proporção da foto, ex. "1 / 1" ou "4 / 3"
 * - titulo e descricao: no máximo 2 linhas (line-clamp)
 * - rodape: espaço livre para preço, botão etc.
 */
export default function Card({
  href,
  foto,
  alt = "",
  proporcao = "1 / 1",
  titulo,
  descricao,
  rodape,
  className = "",
}) {
  const conteudo = (
    <>
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element -- next/image entra quando as fotos vierem do Vercel Blob
        <img src={foto} alt={alt} className={styles.foto} style={{ aspectRatio: proporcao }} />
      ) : (
        <div className={styles.ilustracao} style={{ aspectRatio: proporcao }} role="img" aria-label="Ilustração de bolo">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 20h16" />
            <path d="M5 20v-7h14v7" />
            <path d="M7 13v-3h10v3" />
            <path d="M12 10V6" />
            <path d="M12 4.5v.01" />
          </svg>
        </div>
      )}
      <div className={styles.corpo}>
        <span className={styles.titulo}>{titulo}</span>
        {descricao && <span className={styles.descricao}>{descricao}</span>}
        {rodape && <div className={styles.rodape}>{rodape}</div>}
      </div>
    </>
  );

  const classes = `${styles.card} ${className}`;

  return href ? (
    <Link href={href} className={classes}>
      {conteudo}
    </Link>
  ) : (
    <div className={classes}>{conteudo}</div>
  );
}
