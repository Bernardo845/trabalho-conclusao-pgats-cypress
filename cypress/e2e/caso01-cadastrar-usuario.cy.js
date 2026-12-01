const dados = require('../modules/dados/dados');
const api = require('../modules/api/api');
const menu = require('../modules/menu/menu');
const cadastro = require('../modules/cadastro/cadastro');
const login = require('../modules/login/login');

describe('Caso 1 - Cadastrar usuário', () => {
  let usuario;

  beforeEach(() => {
    usuario = dados.gerarUsuario();
  });

  afterEach(() => {
    api.excluirContaSeExistir(usuario);
  });

  it('cadastra um usuário com todos os dados, confirma que está logado e apaga a conta', () => {
    menu.acessarHome();
    menu.validarHomeVisivel();
    menu.acessarCadastroLogin();
    cadastro.validarTituloNovoUsuario();

    cadastro.iniciarCadastro(usuario.nome, usuario.email);
    cadastro.validarTituloInformacoesConta();
    cadastro.preencherInformacoesConta(usuario);
    cadastro.criarConta();
    cadastro.validarContaCriada();
    cadastro.continuar();
    login.validarUsuarioLogado(usuario.nome);

    cadastro.excluirConta();
    cadastro.validarContaExcluida();
    cadastro.continuar();
  });
});
