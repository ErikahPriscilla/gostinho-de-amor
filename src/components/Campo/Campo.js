import styles from "./Campo.module.css";

/**
 * Campo de formulário com rótulo.
 * - id: liga o <label> ao campo (tocar no rótulo foca o campo)
 * - multilinha: usa <textarea> em vez de <input>
 * - dica: texto pequeno embaixo do campo
 * O resto (type, placeholder, value, onChange...) vai direto para o campo.
 */
export default function Campo({ id, rotulo, dica, multilinha = false, ...resto }) {
  const Elemento = multilinha ? "textarea" : "input";

  return (
    <div className={styles.campo}>
      <label htmlFor={id} className={styles.rotulo}>
        {rotulo}
      </label>
      <Elemento id={id} className={styles.entrada} rows={multilinha ? 3 : undefined} {...resto} />
      {dica && <span className={styles.dica}>{dica}</span>}
    </div>
  );
}
