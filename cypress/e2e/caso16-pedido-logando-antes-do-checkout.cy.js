const dados = require('../modules/dados/dados');
const api = require('../modules/api/api');
const menu = require('../modules/menu/menu');
const cadastro = require('../modules/cadastro/cadastro');
const login = require('../modules/login/login');
const carrinho = require('../modules/carrinho/carrinho');
const pagamento = require('../modules/pagamento/pagamento');

describe('Caso 16 - Fazer pedido: login antes do checkout', () => {
  let usuario;

  beforeEach(() => {
    usuario = dados.gerarUsuario();
    api.criarConta(usuario);
  });

  afterEach(() => {
    api.excluirContaSeExistir(usuario);
  });

  it('faz login, compra dois produtos, paga o pedido e apaga a conta', () => {
    const cartao = dados.gerarCartao(usuario);

    menu.acessarHome();
    menu.validarHomeVisivel();
    menu.acessarCadastroLogin();
    login.validarTituloLogin();
    login.autenticar(usuario);
    login.validarUsuarioLogado(usuario.nome);

    menu.acessarProdutos();
    carrinho.adicionarProduto(0);
    carrinho.continuarComprando();
    carrinho.adicionarProduto(1);
    carrinho.continuarComprando();

    menu.acessarCarrinho();
    carrinho.validarProdutosNoCarrinho(2);
    carrinho.prosseguirParaCheckout();
    carrinho.validarEnderecoERevisaoDoPedido(usuario);
    carrinho.comentarEFazerPedido(dados.comentarioDoPedido);

    pagamento.preencherCartao(cartao);
    pagamento.confirmarPagamento();
    pagamento.validarPedidoConfirmado();

    cadastro.excluirConta();
    cadastro.validarContaExcluida();
    cadastro.continuar();
  });
});
