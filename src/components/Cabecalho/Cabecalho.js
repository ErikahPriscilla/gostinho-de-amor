import Link from "next/link";
import Icone from "@/components/Icone/Icone";
import { marca } from "@/dados/loja";
import styles from "./Cabecalho.module.css";

/**
 * Cabeçalho fixo no topo.
 * - Sem "titulo": logo e nome. No computador (a partir de 900 px)
 *   aparecem também os links do menu.
 * - Com "titulo": seta de voltar e o título da tela (Meu pedido, produto).
 * - itensNoPedido: número que aparece na sacola.
 */
export default function Cabecalho({ titulo, voltarPara = "/", itensNoPedido = 0 }) {
  if (titulo) {
    return (
      <header className={styles.cabecalho}>
        <div className={styles.conteudo}>
          <Link href={voltarPara} className={styles.icone} aria-label="Voltar">
            <Icone nome="voltar" />
          </Link>
          <h1 className={`script ${styles.titulo}`}>{titulo}</h1>
          <span className={styles.espaco} aria-hidden="true" />
        </div>
      </header>
    );
  }

  return (
    <header className={styles.cabecalho}>
      <div className={styles.conteudo}>
        <Link href="/" className={styles.marca}>
          {/* eslint-disable-next-line @next/next/no-img-element -- logo pequeno e fixo */}
          <img src="/logo.png" alt="" width={42} height={42} className={styles.logo} />
          <span className={styles.textoMarca}>
            <span className={`script ${styles.nome}`}>{marca.nomeCurto}</span>
            <span className={styles.subtitulo}>{marca.subtitulo}</span>
          </span>
        </Link>

        {/* Menu: escondido no celular pelo CSS, aparece no computador */}
        <nav className={styles.menu} aria-label="Menu principal">
          <Link href="/cardapio">Cardápio</Link>
          <Link href="/#historia">Nossa história</Link>
          <Link href="/#contato">Contato</Link>
        </nav>

        <Link
          href="/pedido"
          className={`${styles.icone} ${styles.sacola}`}
          aria-label={`Meu pedido, ${itensNoPedido} ${itensNoPedido === 1 ? "item" : "itens"}`}
        >
          <Icone nome="sacola" />
          {itensNoPedido > 0 && <span className={styles.contagem}>{itensNoPedido}</span>}
        </Link>
      </div>
    </header>
  );
}
