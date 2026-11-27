"use client";

// Página TEMPORÁRIA: vitrine dos componentes base para conferir o visual.
// No passo 4 ela vira a tela "Início".
// "use client" porque os chips e o contador mudam com o toque (useState).

import { useState } from "react";
import Botao from "@/components/Botao/Botao";
import Card from "@/components/Card/Card";
import Chip from "@/components/Chip/Chip";
import Campo from "@/components/Campo/Campo";
import Contador from "@/components/Contador/Contador";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import Rodape from "@/components/Rodape/Rodape";
import styles from "./vitrine.module.css";

const massas = ["Baunilha", "Chocolate"];

// "a partir de" fica numa linha pequena e o preço embaixo,
// para o preço caber inteiro mesmo em telas de 360 px.
function APartirDe({ valor }) {
  return (
    <span className={styles.aPartir}>
      <span className="muted">a partir de</span>
      <span className="preco">{valor}</span>
    </span>
  );
}

export default function Vitrine() {
  const [massa, setMassa] = useState("Chocolate");
  const [quantidade, setQuantidade] = useState(1);

  return (
    <div className={styles.pagina}>
      <Cabecalho itensNoPedido={quantidade} />

      <main className={styles.conteudo}>
        <h1 className={`script ${styles.slogan}`}>Adoçando momentos, criando memórias</h1>
        <p className="muted">Confeitaria artesanal</p>

        <section className={styles.bloco}>
          <h2 className={`script ${styles.titulo}`}>Botões</h2>
          <Botao href="/" bloco grande>
            Ver cardápio e fazer pedido
          </Botao>
          <Botao variante="secundario" bloco>
            Copiar mensagem
          </Botao>
          <Botao variante="link">+ Adicionar mais itens</Botao>
        </section>

        <section className={styles.bloco}>
          <h2 className={`script ${styles.titulo}`}>Chips</h2>
          <div className={styles.chips}>
            {massas.map((nome) => (
              <Chip key={nome} ativo={massa === nome} onClick={() => setMassa(nome)}>
                {nome}
              </Chip>
            ))}
          </div>
        </section>

        <section className={styles.bloco}>
          <h2 className={`script ${styles.titulo}`}>Cards</h2>
          <div className={styles.grade}>
            <Card
              foto="/fotos/bolo-borboletas.jpg"
              alt="Bolo branco com borboletas lilás"
              titulo="Bolo personalizado"
              descricao="Do seu tema e do seu jeito"
              rodape={<APartirDe valor="R$ 60,00" />}
            />
            <Card
              foto="/fotos/naked-morango.jpg"
              alt="Naked cake com morangos"
              titulo="Naked cake"
              descricao="Camadas e frutas frescas"
              rodape={<APartirDe valor="R$ 85,00" />}
            />
            <Card
              foto="/fotos/bolo-lacos-velas.jpg"
              alt="Bolo com laços e velas acesas"
              titulo="Bolo de casamento com nome bem comprido para testar"
              descricao="Orçamento sob consulta, combinado pelo WhatsApp com a Elane"
              rodape={<span className="preco">Sob consulta</span>}
            />
            <Card titulo="Sobremesas" descricao="Novidades em breve" />
          </div>
        </section>

        <section className={styles.bloco}>
          <h2 className={`script ${styles.titulo}`}>Campos</h2>
          <Campo id="nome" rotulo="Nome" placeholder="Seu nome" autoComplete="name" />
          <Campo id="data" rotulo="Data de retirada" type="date" dica="A partir de amanhã, em horário comercial." />
          <Campo id="obs" rotulo="Observações" multilinha placeholder="Ex.: tema, cores, nome no topper" />
        </section>

        <section className={styles.bloco}>
          <h2 className={`script ${styles.titulo}`}>Contador</h2>
          <div className={styles.linha}>
            <Contador
              nome="Bolo personalizado"
              valor={quantidade}
              podeDiminuir={quantidade > 0}
              aoDiminuir={() => setQuantidade(quantidade - 1)}
              aoAumentar={() => setQuantidade(quantidade + 1)}
            />
            <span className="preco">R$ {(quantidade * 113.5).toFixed(2).replace(".", ",")}</span>
          </div>
        </section>
      </main>

      <Rodape />
    </div>
  );
}
