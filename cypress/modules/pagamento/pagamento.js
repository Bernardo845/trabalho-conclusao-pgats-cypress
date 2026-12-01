const seletores = {
  nomeNoCartao: '[data-qa="name-on-card"]',
  numeroCartao: '[data-qa="card-number"]',
  cvc: '[data-qa="cvc"]',
  mesValidade: '[data-qa="expiry-month"]',
  anoValidade: '[data-qa="expiry-year"]',
  botaoPagar: '[data-qa="pay-button"]',
  pedidoRealizado: '[data-qa="order-placed"]',
};

function preencherCartao(cartao) {
  cy.get(seletores.nomeNoCartao).type(cartao.nome);
  cy.get(seletores.numeroCartao).type(cartao.numero, { log: false });
  cy.get(seletores.cvc).type(cartao.cvc, { log: false });
  cy.get(seletores.mesValidade).type(cartao.mesValidade);
  cy.get(seletores.anoValidade).type(cartao.anoValidade);
}

function confirmarPagamento() {
  cy.get(seletores.botaoPagar).click();
}

function validarPedidoConfirmado() {
  cy.url().should('include', '/payment_done');
  cy.contains(seletores.pedidoRealizado, /order placed!/i).should('be.visible');
  cy.contains(/your order has been confirmed!/i).should('be.visible');
}

module.exports = {
  seletores,
  preencherCartao,
  confirmarPagamento,
  validarPedidoConfirmado,
};
