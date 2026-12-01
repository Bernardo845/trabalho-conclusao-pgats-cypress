const seletores = {
  rodape: 'footer',
  tituloInscricao: '.single-widget h2',
  campoEmail: '#susbscribe_email', // o id está escrito assim no site
  botaoInscrever: '#subscribe',
  mensagemSucesso: '#success-subscribe',
};

function rolarAteRodape() {
  cy.get(seletores.rodape).scrollIntoView();
}

function validarTituloInscricao() {
  cy.contains(seletores.tituloInscricao, /subscription/i).should('be.visible');
}

function inscrever(email) {
  cy.get(seletores.campoEmail).type(email);
  cy.get(seletores.botaoInscrever).click();
}

function validarInscricaoRealizada() {
  cy.contains(seletores.mensagemSucesso, /you have been successfully subscribed!/i).should('be.visible');
}

module.exports = {
  seletores,
  rolarAteRodape,
  validarTituloInscricao,
  inscrever,
  validarInscricaoRealizada,
};
