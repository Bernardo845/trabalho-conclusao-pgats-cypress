const seletores = {
  tituloLista: '.features_items h2.title',
  cartaoProduto: '.features_items .product-image-wrapper',
  nomeProdutoNaLista: '.features_items .productinfo p',
  linkVerProduto: '.choose a[href^="/product_details/"]',
  detalhes: '.product-information',
  campoBusca: '#search_product',
  botaoBusca: '#submit_search',
};

function validarPaginaTodosProdutos() {
  cy.url().should('include', '/products');
  cy.contains(seletores.tituloLista, /all products/i).should('be.visible');
  cy.get(seletores.cartaoProduto).should('have.length.greaterThan', 0);
}

function abrirDetalhesDoPrimeiroProduto() {
  cy.get(seletores.linkVerProduto).first().click();
  cy.url().should('include', '/product_details/');
}

function validarDetalhesDoProduto() {
  cy.get(`${seletores.detalhes} h2`).should('be.visible').and('not.be.empty');
  cy.contains(`${seletores.detalhes} p`, 'Category:').should('be.visible');
  cy.contains(`${seletores.detalhes} span`, 'Rs.').should('be.visible');
  cy.contains(`${seletores.detalhes} p`, 'Availability:').should('be.visible');
  cy.contains(`${seletores.detalhes} p`, 'Condition:').should('be.visible');
  cy.contains(`${seletores.detalhes} p`, 'Brand:').should('be.visible');
}

function pesquisarProduto(termo) {
  cy.get(seletores.campoBusca).type(termo);
  cy.get(seletores.botaoBusca).click();
}

function validarResultadoDaPesquisa(termo) {
  cy.contains(seletores.tituloLista, /searched products/i).should('be.visible');
  cy.get(seletores.cartaoProduto).should('have.length.greaterThan', 0);
  cy.get(seletores.nomeProdutoNaLista).should(($nomes) => {
    const nomes = $nomes.toArray().map((nome) => nome.innerText.toLowerCase());
    expect(nomes.some((nome) => nome.includes(termo.toLowerCase()))).to.eq(true);
  });
}

module.exports = {
  seletores,
  validarPaginaTodosProdutos,
  abrirDetalhesDoPrimeiroProduto,
  validarDetalhesDoProduto,
  pesquisarProduto,
  validarResultadoDaPesquisa,
};
