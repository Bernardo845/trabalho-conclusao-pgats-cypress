const menu = require('../modules/menu/menu');
const produtos = require('../modules/produtos/produtos');

describe('Caso 8 - Verificar todos os produtos e a página de detalhes', () => {
  it('lista os produtos e mostra nome, categoria, preço, disponibilidade, condição e marca ao abrir um deles', () => {
    menu.acessarHome();
    menu.validarHomeVisivel();
    menu.acessarProdutos();
    produtos.validarPaginaTodosProdutos();

    produtos.abrirDetalhesDoPrimeiroProduto();
    produtos.validarDetalhesDoProduto();
  });
});
