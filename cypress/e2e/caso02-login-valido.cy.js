const dados = require('../modules/dados/dados');
const api = require('../modules/api/api');
const menu = require('../modules/menu/menu');
const cadastro = require('../modules/cadastro/cadastro');
const login = require('../modules/login/login');

describe('Caso 2 - Login com e-mail e senha corretos', () => {
  let usuario;

  beforeEach(() => {
    usuario = dados.gerarUsuario();
    api.criarConta(usuario);
  });

  afterEach(() => {
    api.excluirContaSeExistir(usuario);
  });

  it('faz login com credenciais válidas, confirma que está logado e apaga a conta', () => {
    menu.acessarHome();
    menu.validarHomeVisivel();
    menu.acessarCadastroLogin();
    login.validarTituloLogin();

    login.autenticar(usuario);
    login.validarUsuarioLogado(usuario.nome);

    cadastro.excluirConta();
    cadastro.validarContaExcluida();
  });
});
