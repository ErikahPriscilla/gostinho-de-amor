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
  cidade: "Santo Antônio do Descoberto · GO",
  // TODO: trocar pelo link exato quando a Erika passar o endereço
  linkMaps: "https://www.google.com/maps/search/?api=1&query=Santo+Ant%C3%B4nio+do+Descoberto+GO",
  horario: "Horário comercial · retirada no local",
  // TODO: e-mail da Elane (a Erika vai informar)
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
