const seletores = {
  slider: '#slider',
  linkCadastroLogin: '.navbar-nav a[href="/login"]',
  linkProdutos: '.navbar-nav a[href="/products"]',
  linkCarrinho: '.navbar-nav a[href="/view_cart"]',
};

function acessarHome() {
  cy.visit('/');
}

function validarHomeVisivel() {
  cy.title().should('eq', 'Automation Exercise');
  cy.get(seletores.slider).should('be.visible');
}

function acessarCadastroLogin() {
  cy.get(seletores.linkCadastroLogin).click();
  cy.url().should('include', '/login');
}

function acessarProdutos() {
  cy.get(seletores.linkProdutos).click();
}

function acessarCarrinho() {
  cy.get(seletores.linkCarrinho).click();
}

module.exports = {
  seletores,
  acessarHome,
  validarHomeVisivel,
  acessarCadastroLogin,
  acessarProdutos,
  acessarCarrinho,
};
