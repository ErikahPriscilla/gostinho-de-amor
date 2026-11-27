import styles from "./Chip.module.css";

/**
 * Botão de escolha (massa, tamanho, categoria...).
 * - ativo: marca como selecionado. Usamos aria-pressed para que
 *   leitores de tela também saibam qual está escolhido.
 */
export default function Chip({ ativo = false, children, ...resto }) {
  return (
    <button type="button" className={styles.chip} aria-pressed={ativo} {...resto}>
      {children}
    </button>
  );
}
