const dados = require('../modules/dados/dados');
const menu = require('../modules/menu/menu');
const inscricao = require('../modules/inscricao/inscricao');

describe('Caso 10 - Verificar inscrição na página inicial', () => {
  it('inscreve um e-mail pelo rodapé e mostra a mensagem de sucesso', () => {
    const { email } = dados.gerarUsuario();

    menu.acessarHome();
    menu.validarHomeVisivel();
    inscricao.rolarAteRodape();
    inscricao.validarTituloInscricao();

    inscricao.inscrever(email);
    inscricao.validarInscricaoRealizada();
  });
});
