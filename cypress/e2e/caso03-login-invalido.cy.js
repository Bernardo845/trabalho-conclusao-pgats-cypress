const dados = require('../modules/dados/dados');
const menu = require('../modules/menu/menu');
const login = require('../modules/login/login');

describe('Caso 3 - Login com e-mail e senha incorretos', () => {
  it('mostra erro ao fazer login com credenciais que não existem', () => {
    const usuarioInexistente = dados.gerarUsuario();

    menu.acessarHome();
    menu.validarHomeVisivel();
    menu.acessarCadastroLogin();
    login.validarTituloLogin();

    login.autenticar(usuarioInexistente);
    login.validarCredenciaisInvalidas();
  });
});
