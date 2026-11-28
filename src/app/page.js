// Tela Início.
// É um componente de servidor (sem "use client"): não tem nada que mude
// com o toque, então o HTML já chega pronto e a página abre mais rápido.

import Link from "next/link";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import Rodape from "@/components/Rodape/Rodape";
import Botao from "@/components/Botao/Botao";
import Card from "@/components/Card/Card";
import Foto from "@/components/Foto/Foto";
import Icone from "@/components/Icone/Icone";
import { categorias, contato, historia } from "@/dados/loja";
import styles from "./inicio.module.css";

const passos = [
  { titulo: "Monte o pedido", texto: "no cardápio" },
  { titulo: "Envie no WhatsApp", texto: "resumo pronto" },
  { titulo: "Retire no local", texto: "no horário de funcionamento" },
];

const contatos = [
  { icone: "whatsapp", rotulo: "WhatsApp", valor: contato.whatsapp, href: contato.linkWhatsapp },
  { icone: "instagram", rotulo: "Instagram", valor: contato.instagram, href: contato.linkInstagram },
  { icone: "relogio", rotulo: "Horário", valor: contato.horario },
];

export default function Inicio() {
  return (
    <div className={styles.pagina}>
      <Cabecalho />

      <main>
        {/* 1. Destaque: fotos, slogan e botão principal */}
        <section className={styles.secao}>
          <div className={`${styles.conteudo} ${styles.largo} ${styles.destaque}`}>
            <div className={styles.fotosDestaque}>
              <Foto src="/fotos/bolo-borboletas.jpg" alt="Bolo branco com borboletas lilás" className={styles.fotoArredondada} />
              <Foto src="/fotos/naked-morango.jpg" alt="Naked cake com morangos e laço vermelho" className={`${styles.fotoArredondada} ${styles.fotoDescida}`} />
            </div>
            <div className={styles.textoDestaque}>
              <span className={styles.chamada}>Confeitaria artesanal</span>
              <h1 className={`script ${styles.slogan}`}>Adoçando momentos, criando memórias</h1>
              <p className="muted">Bolos, docinhos e sobremesas feitos à mão, por encomenda.</p>
              <Botao href="/cardapio" grande className={styles.botaoDestaque}>
                Ver cardápio e fazer pedido
              </Botao>
            </div>
          </div>
        </section>

        {/* 2. Categorias: carrossel no celular, grade no computador */}
        <section className={`${styles.secao} ${styles.bege}`} aria-labelledby="produtos">
          <div className={`${styles.conteudo} ${styles.largo}`}>
            <div className={styles.tituloComLink}>
              <h2 id="produtos" className={`script ${styles.titulo}`}>
                Nossos produtos
              </h2>
              <Link href="/cardapio" className={styles.verTudo}>
                Ver tudo
              </Link>
            </div>
          </div>
          <ul className={styles.categorias}>
            {categorias.map((categoria) => (
              <li key={categoria.slug}>
                <Card href="/cardapio" foto={categoria.foto} titulo={categoria.nome} descricao={categoria.resumo} />
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Como encomendar */}
        <section className={styles.secao} aria-labelledby="como">
          <div className={`${styles.conteudo} ${styles.como}`}>
            <h2 id="como" className={`script ${styles.titulo}`}>
              Como encomendar
            </h2>
            <ol className={styles.passos}>
              {passos.map((passo, i) => (
                <li key={passo.titulo} className={styles.passo}>
                  <span className={styles.numero}>{i + 1}</span>
                  <span className={styles.passoTexto}>
                    <strong>{passo.titulo}</strong>
                    <span className="muted">{passo.texto}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Nossa história */}
        <section id="historia" className={`${styles.secao} ${styles.branca}`} aria-labelledby="hist">
          <div className={`${styles.conteudo} ${styles.historia}`}>
            <Foto src="/fotos/bolo-love.jpg" alt="Bolo com morangos e topper Love" className={`${styles.fotoArredondada} ${styles.fotoHistoria}`} />
            <div className={styles.textoHistoria}>
              <h2 id="hist" className={`script ${styles.titulo}`}>
                Nossa história
              </h2>
              <p>{historia.inicio}</p>
              {/* <details> abre e fecha sem JavaScript */}
              <details className={styles.detalhes}>
                <summary>Ler a história completa</summary>
                {historia.resto.map((paragrafo) => (
                  <p key={paragrafo.slice(0, 20)}>{paragrafo}</p>
                ))}
              </details>
              <blockquote className={styles.citacao}>
                <p className="script">“{historia.destaque}”</p>
                <p className="muted">Elane · Gostinho de Amor</p>
              </blockquote>
            </div>
          </div>
        </section>

        {/* 5. Onde estamos */}
        <section id="contato" className={styles.secao} aria-labelledby="cont">
          <div className={`${styles.conteudo} ${styles.contato}`}>
            <div className={styles.listaContato}>
              <h2 id="cont" className={`script ${styles.titulo}`}>
                Onde estamos
              </h2>
              {contatos.map((item) => {
                const conteudo = (
                  <>
                    <span className={styles.iconeContato}>
                      <Icone nome={item.icone} tamanho={20} />
                    </span>
                    <span className={styles.textoContato}>
                      <span className="muted">{item.rotulo}</span>
                      {/* O horário é uma lista: uma linha para cada dia */}
                      {Array.isArray(item.valor) ? (
                        item.valor.map((linha) => <strong key={linha}>{linha}</strong>)
                      ) : (
                        <strong>{item.valor}</strong>
                      )}
                    </span>
                  </>
                );
                return item.href ? (
                  <a key={item.rotulo} href={item.href} target="_blank" rel="noopener noreferrer" className={styles.itemContato}>
                    {conteudo}
                  </a>
                ) : (
                  <div key={item.rotulo} className={styles.itemContato}>
                    {conteudo}
                  </div>
                );
              })}
            </div>
            <div className={styles.mapa}>
              {/* Mapa embutido: busca pelo endereço em texto (não precisa de chave de API).
                  loading="lazy" só carrega o mapa quando a cliente rola até ele. */}
              <iframe
                title="Mapa com a localização da Confeitaria Gostinho de Amor"
                src={`https://www.google.com/maps?q=${encodeURIComponent(contato.endereco)}&output=embed`}
                className={styles.mapaIframe}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <p className={styles.endereco}>
                <Icone nome="local" tamanho={20} />
                <span>{contato.endereco}</span>
              </p>
              <Botao href={contato.linkMaps} variante="secundario" target="_blank" rel="noopener noreferrer">
                Abrir no Google Maps
              </Botao>
            </div>
          </div>
        </section>
      </main>

      <Rodape />
    </div>
  );
}
