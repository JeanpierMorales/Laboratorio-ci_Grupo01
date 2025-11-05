const { verificarLimite } = require('./funcionGrupo1.js');

test('Prueba de Integración: Debe aceptar un pedido válido < 5000', () => {
  const productos = [{ precio: 100, cantidad: 40 }];
  const descuento = 10;
  const resultado = verificarLimite(productos, descuento);
  expect(resultado).toBe(3600);
});

test('Prueba de Integración: Debe rechazar un pedido > 5000', () => {
  const productos = [{ precio: 6000, cantidad: 1 }];
  const descuento = 0;
  const resultado = verificarLimite(productos, descuento);
  expect(resultado).toBe("Error: Pedido excede el límite de S/5000");
});

test('Prueba de Integración: Debe pasar el error de la función base', () => {
  const productos = [];
  const descuento = 10;
  const resultado = verificarLimite(productos, descuento);
  expect(resultado).toBe("Error: no hay productos en el pedido");
});
``
