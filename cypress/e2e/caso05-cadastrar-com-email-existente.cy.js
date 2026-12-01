const dados = require('../modules/dados/dados');
const api = require('../modules/api/api');
const menu = require('../modules/menu/menu');
const cadastro = require('../modules/cadastro/cadastro');

describe('Caso 5 - Cadastrar usuário com e-mail existente', () => {
  let usuario;

  beforeEach(() => {
    usuario = dados.gerarUsuario();
    api.criarConta(usuario);
  });

  afterEach(() => {
    api.excluirContaSeExistir(usuario);
  });

  it('mostra erro ao tentar cadastrar um e-mail que já está em uso', () => {
    menu.acessarHome();
    menu.validarHomeVisivel();
    menu.acessarCadastroLogin();
    cadastro.validarTituloNovoUsuario();

    cadastro.iniciarCadastro(usuario.nome, usuario.email);
    cadastro.validarEmailJaExistente();
  });
});
