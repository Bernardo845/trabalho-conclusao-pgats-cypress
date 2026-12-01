const dados = require('../modules/dados/dados');
const api = require('../modules/api/api');
const menu = require('../modules/menu/menu');
const login = require('../modules/login/login');

describe('Caso 4 - Logout', () => {
  let usuario;

  beforeEach(() => {
    usuario = dados.gerarUsuario();
    api.criarConta(usuario);
  });

  afterEach(() => {
    api.excluirContaSeExistir(usuario);
  });

  it('faz login, sai da conta e volta para a página de login', () => {
    menu.acessarHome();
    menu.validarHomeVisivel();
    menu.acessarCadastroLogin();
    login.validarTituloLogin();

    login.autenticar(usuario);
    login.validarUsuarioLogado(usuario.nome);

    login.sair();
    login.validarPaginaLogin();
  });
});
