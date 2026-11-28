import Cabecalho from "@/components/Cabecalho/Cabecalho";
import Rodape from "@/components/Rodape/Rodape";
import Botao from "@/components/Botao/Botao";
import styles from "./EmBreve.module.css";

// Página provisória para telas que ainda vamos construir (evita o erro 404).
export default function EmBreve({ titulo, texto }) {
  return (
    <div className={styles.pagina}>
      <Cabecalho />
      <main className={styles.conteudo}>
        <h1 className="script">{titulo}</h1>
        <p className="muted">{texto}</p>
        <Botao href="/" variante="secundario">
          Voltar para o início
        </Botao>
      </main>
      <Rodape />
    </div>
  );
}
