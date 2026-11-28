// DADOS PROVISÓRIOS da loja.
// No passo 3 eles vão para o banco de dados (tabelas Categoria e Configuracao),
// e a Elane poderá editar tudo pelo painel. Até lá, ficam aqui num lugar só.

export const marca = {
  nome: "Confeitaria Gostinho de Amor", // nome completo (título da aba, rodapé)
  nomeCurto: "Gostinho de Amor", // aparece no cabeçalho
  subtitulo: "Confeitaria artesanal",
};

export const contato = {
  whatsapp: "(61) 99198-9431",
  // Link do WhatsApp: 55 (Brasil) + DDD + número, só dígitos
  linkWhatsapp: "https://wa.me/5561991989431",
  instagram: "@gostinhodeamor.confeitaria",
  linkInstagram: "https://www.instagram.com/gostinhodeamor.confeitaria/",
  endereco: "Quadra 02 lote 10a, Mansões Bittencourt, Santo Antônio do Descoberto - GO, 72904-270",
  // Link do botão "Abrir no Google Maps"
  linkMaps: "https://maps.app.goo.gl/UaQWs7k57Fhj8ZVt5",
  // Horário de funcionamento (valor inicial; no passo 3 vira editável no painel)
  horario: ["Ter a sáb · 8h às 18h", "Dom · 8h às 12h30", "Seg · fechado"],
  // E-mail: fica fora do site até a confeitaria criar o e-mail novo
};

export const categorias = [
  { slug: "bolo-personalizado", nome: "Bolo personalizado", resumo: "Do seu tema e do seu jeito", foto: "/fotos/bolo-borboletas.jpg" },
  { slug: "naked-cake", nome: "Naked cake", resumo: "Camadas e frutas frescas", foto: "/fotos/naked-morango.jpg" },
  { slug: "bolos-caseiros", nome: "Bolos caseiros", resumo: "Para o café da tarde", foto: "/fotos/bolo-chocolate.jpg" },
  { slug: "docinhos", nome: "Docinhos", resumo: "Tradicionais e gourmet", foto: "/fotos/beijinho.jpg" },
  { slug: "bolo-de-casamento", nome: "Bolo de casamento", resumo: "Orçamento sob consulta", foto: null },
  { slug: "sobremesas", nome: "Sobremesas", resumo: "Novidades em breve", foto: null },
];

// Texto aprovado pela Elane (docs/historia.md)
export const historia = {
  inicio:
    "Sempre gostei de fazer bolo: nos aniversários, os melados de chocolate, e nos lanches, aqueles bolos caseiros. Um dia, meu sobrinho Davi, com uns 5 ou 6 anos, me disse: “Tia, vamos vender seus bolos! Seu bolo é o melhor do mundo!”. Guardei aquelas palavras no coração.",
  resto: [
    "Alguns anos depois, decidimos começar. Não foi fácil, e não é. Mas quando entrego uma encomenda e vejo o sorriso no rosto de quem recebe, tudo vale a pena.",
    "Certa vez, comentei que admirava quem trabalha cuidando das pessoas, e que sentia que minha profissão não era tão importante. Uma mulher ao meu lado respondeu: “Sua profissão é muito importante.”",
  ],
  destaque: "Você sempre estará nos momentos mais felizes da vida das pessoas.",
};
