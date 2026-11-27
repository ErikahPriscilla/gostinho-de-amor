import styles from "./Contador.module.css";

/**
 * Botões − e + com o número no meio (quantidade no pedido, sabores de docinho).
 * - aoDiminuir / aoAumentar: funções chamadas nos toques
 * - podeDiminuir / podeAumentar: desligam o botão no limite
 * - nome: usado na descrição para leitor de tela, ex. "Beijinho"
 */
export default function Contador({
  valor,
  aoDiminuir,
  aoAumentar,
  podeDiminuir = true,
  podeAumentar = true,
  nome = "",
}) {
  return (
    <div className={styles.contador}>
      <button type="button" className={styles.botao} onClick={aoDiminuir} disabled={!podeDiminuir} aria-label={`Diminuir ${nome}`.trim()}>
        −
      </button>
      <span className={styles.valor} aria-live="polite">
        {valor}
      </span>
      <button type="button" className={styles.botao} onClick={aoAumentar} disabled={!podeAumentar} aria-label={`Aumentar ${nome}`.trim()}>
        +
      </button>
    </div>
  );
}
