import Link from "next/link";
import styles from "./Botao.module.css";

/**
 * Botão do site.
 * - variante: "primario" (marrom), "secundario" (borda rosa) ou "link" (só texto)
 * - href: se tiver, vira um link (<a>); se não, vira um <button>
 * - bloco: ocupa a largura toda
 * - grande: um pouco mais alto (ações principais da tela)
 */
export default function Botao({
  variante = "primario",
  href,
  bloco = false,
  grande = false,
  className = "",
  children,
  ...resto
}) {
  const classes = [
    styles.botao,
    styles[variante],
    bloco && styles.bloco,
    grande && styles.grande,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes} {...resto}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...resto}>
      {children}
    </button>
  );
}
