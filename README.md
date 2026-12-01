# Trabalho de Conclusão PGATS - Cypress

Automação E2E da aplicação [Automation Exercise](https://www.automationexercise.com) com Cypress.

## Casos automatizados

| Caso | Arquivo |
| --- | --- |
| 1 - Cadastrar usuário | `cypress/e2e/caso01-cadastrar-usuario.cy.js` |
| 2 - Login com dados corretos | `cypress/e2e/caso02-login-valido.cy.js` |
| 3 - Login com dados incorretos | `cypress/e2e/caso03-login-invalido.cy.js` |
| 4 - Logout | `cypress/e2e/caso04-logout.cy.js` |
| 5 - Cadastro com e-mail existente | `cypress/e2e/caso05-cadastrar-com-email-existente.cy.js` |
| 8 - Produtos e página de detalhes | `cypress/e2e/caso08-produtos-e-detalhes.cy.js` |
| 9 - Pesquisar produto | `cypress/e2e/caso09-pesquisar-produto.cy.js` |
| 10 - Inscrição no rodapé | `cypress/e2e/caso10-inscricao-no-rodape.cy.js` |
| 15 - Pedido: cadastrar antes do checkout | `cypress/e2e/caso15-pedido-cadastrando-antes-do-checkout.cy.js` |
| 16 - Pedido: login antes do checkout | `cypress/e2e/caso16-pedido-logando-antes-do-checkout.cy.js` |

## Como rodar

```bash
npm ci
npm test            # roda sem abrir a janela e gera o relatório
npm run cy:open     # abre o Cypress no modo interativo
```

O relatório HTML fica em `cypress/reports/html/index.html`.

## Estrutura

```
cypress/
  e2e/        specs: só chamam ações e passam dados
  modules/    uma pasta por contexto (cadastro, login, produtos, carrinho, pagamento, inscricao, menu, dados, api)
  support/    configuração global (relatório e bloqueio de anúncios)
.github/workflows/cypress.yml   execução no GitHub Actions
```

## Decisões

- Cada módulo guarda seus seletores em `const seletores` (com `data-qa` quando a página tem) e exporta funções com `module.exports`. Os `should` ficam nas funções de validação.
- Cada caso cria o próprio usuário (e-mail novo a cada execução) e não depende da conta de outro caso.
- Quando o cadastro não é o assunto do caso, a conta é criada pela API do site (`/api/createAccount`). A limpeza no `afterEach` usa `/api/deleteAccount`, então nenhuma conta fica sobrando, mesmo se o teste falhar.
- O site carrega anúncios que cobrem a tela. Eles são bloqueados com `cy.intercept` em `cypress/support/e2e.js`.
- O caso 14 não está incluído. O caso 15 cadastra antes do checkout.
