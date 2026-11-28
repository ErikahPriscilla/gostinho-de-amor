import { marca } from "@/dados/loja";
import styles from "./Rodape.module.css";

export default function Rodape() {
  return (
    <footer className={styles.rodape}>
      © {marca.nome} · {marca.subtitulo}
    </footer>
  );
}
