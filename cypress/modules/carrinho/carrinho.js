const seletores = {
  cartaoProduto: '.features_items .productinfo',
  botaoAdicionar: 'a.add-to-cart',
  modalCarrinho: '#cartModal',
  botaoContinuarComprando: '#cartModal button.close-modal',
  linhaProdutoNoCarrinho: '#cart_info_table tbody tr[id^="product-"]',
  botaoCheckout: 'a.check_out',
  enderecoEntrega: '#address_delivery',
  enderecoCobranca: '#address_invoice',
  revisaoPedido: '#cart_info',
  comentario: 'textarea[name="message"]',
  botaoFazerPedido: 'a[href="/payment"]',
};

function adicionarProduto(indice) {
  cy.get(seletores.cartaoProduto).eq(indice).find(seletores.botaoAdicionar).click();
  cy.get(seletores.modalCarrinho).should('be.visible');
}

function continuarComprando() {
  cy.get(seletores.botaoContinuarComprando).click();
  cy.get(seletores.modalCarrinho).should('not.be.visible');
}

function validarProdutosNoCarrinho(quantidade) {
  cy.url().should('include', '/view_cart');
  cy.get(seletores.linhaProdutoNoCarrinho).should('have.length', quantidade);
}

function prosseguirParaCheckout() {
  cy.get(seletores.botaoCheckout).click();
  cy.url().should('include', '/checkout');
}

function validarEnderecoERevisaoDoPedido(usuario) {
  cy.get(seletores.enderecoEntrega)
    .should('be.visible')
    .and('contain.text', usuario.endereco)
    .and('contain.text', usuario.celular);
  cy.get(seletores.enderecoCobranca).should('be.visible').and('contain.text', usuario.endereco);
  cy.get(seletores.revisaoPedido).should('be.visible');
}

function comentarEFazerPedido(comentario) {
  cy.get(seletores.comentario).type(comentario);
  cy.get(seletores.botaoFazerPedido).click();
  cy.url().should('include', '/payment');
}

module.exports = {
  seletores,
  adicionarProduto,
  continuarComprando,
  validarProdutosNoCarrinho,
  prosseguirParaCheckout,
  validarEnderecoERevisaoDoPedido,
  comentarEFazerPedido,
};
