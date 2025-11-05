
const { verificarLimite } = require('./funcionGrupo1.js');
const { calcularTotalPedido } = require('./pedido.js');

jest.mock('./pedido.js', () => ({
  calcularTotalPedido: jest.fn()
}));

beforeEach(() => {
  calcularTotalPedido.mockClear();
});

test('Prueba Unitaria: Debe aceptar un pedido de S/5000', () => {

  calcularTotalPedido.mockReturnValue(5000); 

  expect(verificarLimite([], 0)).toBe(5000);
});


test('Prueba Unitaria: Debe rechazar un pedido de S/5001', () => {

  calcularTotalPedido.mockReturnValue(5001);
  

  expect(verificarLimite([], 0)).toBe("Error: Pedido excede el límite de S/5000");
});