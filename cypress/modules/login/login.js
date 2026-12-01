const seletores = {
  tituloLogin: '.login-form h2',
  email: '[data-qa="login-email"]',
  senha: '[data-qa="login-password"]',
  botaoLogin: '[data-qa="login-button"]',
  mensagemErro: '.login-form p',
  itemMenu: '.navbar-nav li',
  linkLogout: '.navbar-nav a[href="/logout"]',
};

function validarTituloLogin() {
  cy.contains(seletores.tituloLogin, /login to your account/i).should('be.visible');
}

function preencherCredenciais(email, senha) {
  cy.get(seletores.email).type(email);
  cy.get(seletores.senha).type(senha, { log: false });
}

function clicarLogin() {
  cy.get(seletores.botaoLogin).click();
}

function autenticar(usuario) {
  preencherCredenciais(usuario.email, usuario.senha);
  clicarLogin();
}

function validarUsuarioLogado(nome) {
  cy.contains(seletores.itemMenu, /logged in as/i)
    .find('b')
    .should('have.text', nome);
}

function validarCredenciaisInvalidas() {
  cy.contains(seletores.mensagemErro, /your email or password is incorrect!/i).should('be.visible');
}

function sair() {
  cy.get(seletores.linkLogout).click();
}

function validarPaginaLogin() {
  cy.url().should('include', '/login');
  validarTituloLogin();
}

module.exports = {
  seletores,
  validarTituloLogin,
  preencherCredenciais,
  clicarLogin,
  autenticar,
  validarUsuarioLogado,
  validarCredenciaisInvalidas,
  sair,
  validarPaginaLogin,
};
