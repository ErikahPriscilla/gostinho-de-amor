import Link from "next/link";
import Icone from "@/components/Icone/Icone";
import styles from "./Cabecalho.module.css";

/**
 * Cabeçalho fixo no topo.
 * - Sem "titulo": mostra o logo e o nome (página inicial, cardápio).
 * - Com "titulo": mostra a seta de voltar e o título da tela (Meu pedido, produto).
 * - itensNoPedido: número que aparece na sacola.
 */
export default function Cabecalho({ titulo, voltarPara = "/", itensNoPedido = 0 }) {
  return (
    <header className={styles.cabecalho}>
      {titulo ? (
        <>
          <Link href={voltarPara} className={styles.icone} aria-label="Voltar">
            <Icone nome="voltar" />
          </Link>
          <h1 className={`script ${styles.titulo}`}>{titulo}</h1>
          <span className={styles.espaco} aria-hidden="true" />
        </>
      ) : (
        <>
          <Link href="/" className={styles.marca}>
            {/* eslint-disable-next-line @next/next/no-img-element -- logo pequeno e fixo */}
            <img src="/logo.png" alt="" width={42} height={42} className={styles.logo} />
            <span className={`script ${styles.nome}`}>Gostinho de Amor</span>
          </Link>
          <Link
            href="/pedido"
            className={`${styles.icone} ${styles.sacola}`}
            aria-label={`Meu pedido, ${itensNoPedido} ${itensNoPedido === 1 ? "item" : "itens"}`}
          >
            <Icone nome="sacola" />
            {itensNoPedido > 0 && <span className={styles.contagem}>{itensNoPedido}</span>}
          </Link>
        </>
      )}
    </header>
  );
}
