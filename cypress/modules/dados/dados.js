// Massa de dados dos testes. O e-mail muda a cada chamada para não repetir cadastro.

function gerarUsuario() {
  const id = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  return {
    nome: `Teste${id}`,
    email: `teste.${id}@example.com`,
    senha: 'Senha@123',
    titulo: 'Mr',
    diaNascimento: '10',
    mesNascimento: 'May',
    anoNascimento: '1990',
    primeiroNome: 'Teste',
    sobrenome: 'Automacao',
    empresa: 'PGATS',
    endereco: 'Rua das Flores, 100',
    endereco2: 'Apto 12',
    pais: 'Canada',
    estado: 'Ontario',
    cidade: 'Toronto',
    cep: '12345',
    celular: '11999999999',
  };
}

function gerarCartao(usuario) {
  return {
    nome: `${usuario.primeiroNome} ${usuario.sobrenome}`,
    numero: '4111111111111111',
    cvc: '123',
    mesValidade: '12',
    anoValidade: '2030',
  };
}

module.exports = {
  gerarUsuario,
  gerarCartao,
  termoDeBusca: 'Blue Top',
  comentarioDoPedido: 'Favor entregar em horário comercial.',
};
