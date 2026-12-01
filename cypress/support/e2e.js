require('cypress-mochawesome-reporter/register');

// O site carrega anúncios (Google Ads) que cobrem a tela e quebram cliques.
// Bloqueamos essas requisições em todos os testes.
const DOMINIOS_DE_ANUNCIO =
  /(googlesyndication|doubleclick|googleadservices|adservice\.google|pagead|googletagmanager|google-analytics)/;

beforeEach(() => {
  cy.intercept(DOMINIOS_DE_ANUNCIO, { statusCode: 204, body: '' });
});

// Erros de JavaScript vindos de scripts de terceiros do site não devem derrubar o teste.
Cypress.on('uncaught:exception', () => false);
