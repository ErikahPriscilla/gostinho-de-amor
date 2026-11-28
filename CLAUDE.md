# Gostinho de Amor · Instruções do projeto

Site full stack da **Confeitaria Gostinho de Amor** (Elane, Santo Antônio do Descoberto · GO).
Projeto de portfólio da **Erika** (desenvolvedora front-end em formação), com uso real pela confeitaria.

## Como trabalhar comigo (muito importante)

Eu estou aprendendo e preciso saber explicar este projeto numa entrevista.

- Antes de cada etapa, explique **o que** vai fazer e **por quê**, em português simples.
- Depois de cada etapa, mostre os arquivos criados ou alterados e explique as partes principais do código.
- Nas partes boas para aprender (componentes React, rotas da API, modelagem do banco, deploy), me guie passo a passo e me deixe escrever o código quando fizer sentido.
- Faça commits pequenos, com mensagens claras em português (ex.: `feat: cria card de produto`).
- Não adicione bibliotecas sem explicar para que servem e se existe opção mais simples.
- Se algo não estiver definido aqui, pergunte antes de inventar.

## Stack

| Parte | Tecnologia | Para quê |
| --- | --- | --- |
| Front-end e back-end | Next.js (App Router) com JavaScript | Páginas em React e rotas da API no mesmo projeto |
| Banco de dados | PostgreSQL | Produtos, categorias, opções, pedidos |
| Acesso ao banco | Prisma | Modelos e migrações legíveis |
| Login do admin | Auth.js (credentials) + senha com bcrypt | Proteger o painel da Elane |
| Fotos dos produtos | Vercel Blob | Upload das fotos pelo admin |
| Estilo | CSS Modules ou Tailwind (decidir comigo) | Identidade visual e responsividade |
| Deploy | Vercel | Publicar o site |

TypeScript fica para uma segunda versão.

## Regra número 1: celular primeiro

A maioria das clientes vai usar o celular.

- Comece todo layout por 360 a 390 px de largura e depois adapte para tablet e computador.
- Pouca rolagem: espaçamentos enxutos, nada repetido, seções curtas.
- Áreas de toque com no mínimo 44 px.
- **Nada quebrado:**
  - nomes de produto com no máximo 2 linhas (line-clamp);
  - preços e valores com `white-space: nowrap`;
  - fotos com proporção fixa (`aspect-ratio`), **sem cortar a foto**: ela aparece inteira (`object-fit: contain`) e o espaço que sobra fica com fundo liso creme (componente `Foto`);
  - cards da mesma lista com a mesma altura;
  - o nome "Gostinho de Amor" sempre em uma linha.
- Testar em 360 px, 390 px, 768 px e 1280 px.

## Identidade visual

Cores tiradas do logo:

| Nome | Cor | Uso |
| --- | --- | --- |
| Creme | `#FCFCF0` | Fundo das páginas |
| Bege | `#EDE4D5` | Fundo de seções alternadas, ilustrações |
| Rosa | `#E8A9AE` | Seleções (chips ativos), detalhes |
| Rosa claro | `#F7E1E2` | Destaques suaves (citação, ícones) |
| Marrom | `#74342A` | Títulos, botões principais, cabeçalho do admin |
| Texto | `#3F2420` | Texto principal |
| Texto secundário | `#6E4A42` | Descrições |
| Borda | `#EADFD2` | Bordas de cards |

- Títulos: **Dancing Script** 700 (Google Fonts), em marrom.
- Corpo: **Inter** 400 a 700. Precisa ser fácil de ler.
- Botão principal: fundo marrom, texto branco, borda totalmente arredondada.
- Botão secundário: fundo branco, borda rosa, texto marrom.
- Cards: fundo branco, borda `#EADFD2`, raio 18 px.
- Contraste mínimo 4.5:1 no texto.

Textos fixos:
- Nome da marca: **Confeitaria Gostinho de Amor**. No cabeçalho aparece "Gostinho de Amor" com o subtítulo "Confeitaria artesanal".
- Slogan (topo da página inicial): **"Adoçando momentos, criando memórias"**
- Subtítulo: "Confeitaria artesanal"
- Frase de destaque na Nossa história: **"Você sempre estará nos momentos mais felizes da vida das pessoas."**
- Texto da história: arquivo `docs/historia.md` (versão aprovada pela Elane).

## Telas

### Área da cliente (sem login)

1. **Início**
   - Foto principal, slogan, botão "Ver cardápio e fazer pedido".
   - Categorias num carrossel horizontal no celular e em grade no computador.
   - "Como encomendar" em 3 passos.
   - "Nossa história" com o início do texto, botão "Ler a história completa" (`<details>`) e a frase de destaque.
   - "Onde estamos": mapa (Google Maps embutido) com endereço em texto, WhatsApp, Instagram e horário. (E-mail fora até existir o e-mail novo.)
2. **Cardápio**
   - Busca, filtros por categoria e lista de produtos.
   - Categoria sem produtos mostra "Novidades em breve".
3. **Produto (bolos)**
   - Opções: massa, tamanho (peso ou diâmetro), recheio (com adicional por kg), topper e observações.
   - O preço é recalculado na hora.
4. **Docinhos**
   - Abas Tradicionais e Gourmet; pacote de 25, 50 ou 100.
   - A cliente distribui os sabores de 5 em 5, com uma barra de progresso.
   - O botão só libera quando o pacote está completo.
5. **Meu pedido**
   - Itens com + e −; nome, WhatsApp e data de retirada; total e entrada de 50%.
   - O pedido fica salvo no navegador (localStorage) até ser finalizado.
6. **Pedido salvo**
   - Número do pedido e resumo.
   - Botão "Enviar pelo WhatsApp", botão "Copiar mensagem" e o número da Elane visível.

### Área da Elane (com login, pensada para o celular)

1. **Login** com e-mail e senha.
2. **Meus produtos:** lista com foto, categoria, preço e um interruptor Ativo/Pausado.
3. **Editar produto:**
   - Fotos (a primeira é a capa), nome, categoria, descrição.
   - Como é cobrado; tabela de tamanhos e preços.
   - Massas, recheios com adicional, mostrar no cardápio.
4. **Pedidos:**
   - Lista com filtros (Novo, Confirmado, Em produção, Pronto, Retirado, Cancelado).
   - Botão "Chamar cliente" no WhatsApp e mudança de status.
   - No computador, a mesma lista em tabela.

Tudo do cardápio deve ser editável pela Elane: produtos, fotos, categorias, massas, recheios, sabores de docinho e preços. Ela vai começar com poucos produtos e acrescentar aos poucos.

## Categorias iniciais

Bolo personalizado · Naked cake · Bolo de casamento (sob consulta) · Bolos caseiros · Docinhos tradicionais · Docinhos gourmet · Sobremesas (começa vazia).

## Regras de negócio

- Entrada de 50% para confirmar a encomenda, combinada pelo WhatsApp. Não há pagamento no site.
- Retirada no local, dentro do horário de funcionamento. **Pode ser no mesmo dia**, com algumas horas de antecedência; o horário exato é **combinado pelo WhatsApp**.
  - Na tela Meu pedido, a data de retirada aceita a partir de hoje, com o aviso: "Retirada no mesmo dia com algumas horas de antecedência. O horário é combinado pelo WhatsApp."
  - Não mostrar "1 dia de antecedência".
- Não há entrega própria. A entrega será só pelo iFood, quando a loja estiver lá (link externo).
- Bolos: preço por peso (1 kg, 1,5 kg, 2 kg...) ou por diâmetro (naked: 15, 20, 25 cm). Acima de 3 kg, sob consulta.
- Recheio especial soma um valor por kg.
- Topper e decoração a partir de R$ 15.
- Docinhos: mínimo de 25 unidades; a cliente pode misturar sabores no mesmo pacote.
- Pagamentos aceitos (informativo): Pix, dinheiro, ticket, débito e crédito.
- **O preço é sempre recalculado no servidor.** Nunca confiar no valor que vem do navegador.
- Produto pausado não aparece no cardápio e não pode ser pedido.

Preços iniciais: usar o cardápio antigo (`docs/cardapio-gostinho-de-amor.json`) como dados iniciais (seed). Depois a Elane altera pelo admin.

## Fluxo do pedido (não pode falhar)

1. A cliente toca em "Finalizar pedido".
2. O front envia o pedido para `POST /api/pedidos`.
3. O servidor valida os dados, recalcula o preço, **salva no banco** e devolve o número do pedido.
4. A tela "Pedido salvo" mostra o resumo e o botão "Enviar pelo WhatsApp".
5. O botão é um link `https://wa.me/55DDDNUMERO?text=...` com a mensagem montada e codificada com `encodeURIComponent`.
   - O link precisa ser aberto pelo toque da cliente, nunca automaticamente depois de um `await`, porque o navegador bloqueia.
6. Botão "Copiar mensagem" como plano B, com o número da Elane visível.
7. O pedido aparece no painel da Elane mesmo que a cliente não envie no WhatsApp.

Testar:
- Android, iPhone e computador;
- com e sem WhatsApp instalado;
- nomes com acento;
- pedidos longos.

## Modelo de dados (ponto de partida, revisar comigo)

- `Categoria`: id, nome, slug, ordem, ativa
- `Produto`: id, categoriaId, nome, descricao, tipoPreco (PESO, TAMANHO, QUANTIDADE, UNICO, CONSULTA), ativo, ordem
- `FotoProduto`: id, produtoId, url, ordem
- `OpcaoPreco`: id, produtoId, rotulo (ex.: "1,5 kg", "20 cm", "25 un."), valor, quantidade
- `Massa`: id, produtoId, nome
- `Recheio`: id, produtoId, nome, adicionalPorKg
- `SaborDocinho`: id, produtoId, nome, ativo
- `Pedido`: id, numero, nomeCliente, whatsappCliente, dataRetirada, total, entrada, status, criadoEm
- `ItemPedido`: id, pedidoId, produtoId, descricao, quantidade, valor, detalhes (JSON com massa, recheio, sabores)
- `Admin`: id, email, senhaHash
- `Configuracao`: whatsapp, instagram, email, endereco, linkMaps, linkIfood, textoHistoria, horario (editável pela Elane; valor inicial em "Dados da confeitaria")

## Dados da confeitaria

- WhatsApp: (61) 99198-9431
- Instagram: @gostinhodeamor.confeitaria · https://www.instagram.com/gostinhodeamor.confeitaria/
- E-mail: **fora do site** até a confeitaria criar o e-mail novo
- Endereço: Quadra 02 lote 10a, Mansões Bittencourt, Santo Antônio do Descoberto - GO, 72904-270
- Google Maps: https://maps.app.goo.gl/UaQWs7k57Fhj8ZVt5 (o mapa embutido busca pelo endereço em texto, porque link curto não funciona em `<iframe>`)
- Horário de funcionamento (valor inicial, editável no painel):
  - Ter a sáb · 8h às 18h
  - Dom · 8h às 12h30
  - Seg · fechado

## Deploy

- Banco: Neon, região São Paulo (`sa-east-1`).
- Vercel: configurar as funções na região **São Paulo (`gru1`)**, perto do banco.
- Variáveis de ambiente (`DATABASE_URL`, `DIRECT_URL` e as próximas) só no `.env` e nas configurações do Vercel, **nunca no GitHub**.
- **Antes de publicar, trocar a senha do banco no Neon (Reset password) e atualizar no .env e no Vercel.**

## Fotos

Usar só as fotos autorizadas pela Elane, que estão em `public/fotos/`.
Nomes escritos nas fotos (ex.: no topper) podem aparecer.
Não usar fotos com personagens e marcas de terceiros.
Categoria sem foto usa uma ilustração simples no bege `#EDE4D5`.

## Ordem de trabalho sugerida

1. Criar o projeto Next.js, organizar as pastas e subir no GitHub.
2. Variáveis de cor, fontes e componentes base (botão, card, chip, campo).
3. Prisma, modelo de dados e seed com o cardápio antigo.
4. Telas da cliente: Início, Cardápio, Produto, Docinhos, Meu pedido.
5. API de pedidos e tela "Pedido salvo" com WhatsApp.
6. Login e área da Elane: produtos, edição, fotos, pedidos.
7. Testes de responsividade e do fluxo do pedido.
8. Deploy no Vercel (me ensinar passo a passo).
9. README com descrição, tecnologias, como rodar, prints e link do site.
