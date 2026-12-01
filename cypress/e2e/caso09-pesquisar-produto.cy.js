const dados = require('../modules/dados/dados');
const menu = require('../modules/menu/menu');
const produtos = require('../modules/produtos/produtos');

describe('Caso 9 - Pesquisar produto', () => {
  it('pesquisa um produto pelo nome e mostra os produtos relacionados à busca', () => {
    menu.acessarHome();
    menu.validarHomeVisivel();
    menu.acessarProdutos();
    produtos.validarPaginaTodosProdutos();

    produtos.pesquisarProduto(dados.termoDeBusca);
    produtos.validarResultadoDaPesquisa(dados.termoDeBusca);
  });
});
