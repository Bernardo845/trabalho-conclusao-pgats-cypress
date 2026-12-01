const dados = require('../modules/dados/dados');
const api = require('../modules/api/api');
const menu = require('../modules/menu/menu');
const cadastro = require('../modules/cadastro/cadastro');
const login = require('../modules/login/login');
const carrinho = require('../modules/carrinho/carrinho');
const pagamento = require('../modules/pagamento/pagamento');

describe('Caso 15 - Fazer pedido: cadastrar antes do checkout', () => {
  let usuario;

  beforeEach(() => {
    usuario = dados.gerarUsuario();
  });

  afterEach(() => {
    api.excluirContaSeExistir(usuario);
  });

  it('cadastra o usuário, compra dois produtos, paga o pedido e apaga a conta', () => {
    const cartao = dados.gerarCartao(usuario);

    menu.acessarHome();
    menu.validarHomeVisivel();
    cadastro.cadastrarUsuario(usuario);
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
