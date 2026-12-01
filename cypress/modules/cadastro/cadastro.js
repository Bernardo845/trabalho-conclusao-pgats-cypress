const menu = require('../menu/menu');

const seletores = {
  tituloNovoUsuario: '.signup-form h2',
  nomeSignup: '[data-qa="signup-name"]',
  emailSignup: '[data-qa="signup-email"]',
  botaoSignup: '[data-qa="signup-button"]',
  mensagemSignup: '.signup-form p',
  tituloInformacoesConta: '.login-form h2',
  generoMr: '#id_gender1',
  generoMrs: '#id_gender2',
  senha: '[data-qa="password"]',
  dia: '[data-qa="days"]',
  mes: '[data-qa="months"]',
  ano: '[data-qa="years"]',
  newsletter: '#newsletter',
  ofertasParceiros: '#optin',
  primeiroNome: '[data-qa="first_name"]',
  sobrenome: '[data-qa="last_name"]',
  empresa: '[data-qa="company"]',
  endereco: '[data-qa="address"]',
  endereco2: '[data-qa="address2"]',
  pais: '[data-qa="country"]',
  estado: '[data-qa="state"]',
  cidade: '[data-qa="city"]',
  cep: '[data-qa="zipcode"]',
  celular: '[data-qa="mobile_number"]',
  botaoCriarConta: '[data-qa="create-account"]',
  contaCriada: '[data-qa="account-created"]',
  contaExcluida: '[data-qa="account-deleted"]',
  botaoContinuar: '[data-qa="continue-button"]',
  linkExcluirConta: '.navbar-nav a[href="/delete_account"]',
};

function validarTituloNovoUsuario() {
  cy.contains(seletores.tituloNovoUsuario, /new user signup!/i).should('be.visible');
}

function iniciarCadastro(nome, email) {
  cy.get(seletores.nomeSignup).type(nome);
  cy.get(seletores.emailSignup).type(email);
  cy.get(seletores.botaoSignup).click();
}

function validarTituloInformacoesConta() {
  cy.contains(seletores.tituloInformacoesConta, /enter account information/i).should('be.visible');
}

function preencherInformacoesConta(usuario) {
  const generos = { Mr: seletores.generoMr, Mrs: seletores.generoMrs };
  cy.get(generos[usuario.titulo]).check();
  cy.get(seletores.senha).type(usuario.senha, { log: false });
  cy.get(seletores.dia).select(usuario.diaNascimento);
  cy.get(seletores.mes).select(usuario.mesNascimento);
  cy.get(seletores.ano).select(usuario.anoNascimento);
  cy.get(seletores.newsletter).check();
  cy.get(seletores.ofertasParceiros).check();

  cy.get(seletores.primeiroNome).type(usuario.primeiroNome);
  cy.get(seletores.sobrenome).type(usuario.sobrenome);
  cy.get(seletores.empresa).type(usuario.empresa);
  cy.get(seletores.endereco).type(usuario.endereco);
  cy.get(seletores.endereco2).type(usuario.endereco2);
  cy.get(seletores.pais).select(usuario.pais);
  cy.get(seletores.estado).type(usuario.estado);
  cy.get(seletores.cidade).type(usuario.cidade);
  cy.get(seletores.cep).type(usuario.cep);
  cy.get(seletores.celular).type(usuario.celular);
}

function criarConta() {
  cy.get(seletores.botaoCriarConta).click();
}

function validarContaCriada() {
  cy.contains(seletores.contaCriada, /account created!/i).should('be.visible');
}

function continuar() {
  cy.get(seletores.botaoContinuar).click();
}

function validarEmailJaExistente() {
  cy.contains(seletores.mensagemSignup, /email address already exist!/i).should('be.visible');
}

function excluirConta() {
  cy.get(seletores.linkExcluirConta).click();
}

function validarContaExcluida() {
  cy.contains(seletores.contaExcluida, /account deleted!/i).should('be.visible');
}

// Fluxo completo de cadastro, reaproveitado pelo caso 15.
function cadastrarUsuario(usuario) {
  menu.acessarCadastroLogin();
  validarTituloNovoUsuario();
  iniciarCadastro(usuario.nome, usuario.email);
  validarTituloInformacoesConta();
  preencherInformacoesConta(usuario);
  criarConta();
  validarContaCriada();
  continuar();
}

module.exports = {
  seletores,
  validarTituloNovoUsuario,
  iniciarCadastro,
  validarTituloInformacoesConta,
  preencherInformacoesConta,
  criarConta,
  validarContaCriada,
  continuar,
  validarEmailJaExistente,
  excluirConta,
  validarContaExcluida,
  cadastrarUsuario,
};
