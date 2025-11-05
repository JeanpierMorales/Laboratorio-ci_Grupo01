const { calcularTotalPedido } = require('./pedido.js');

function verificarLimite(productos, descuento) {

  const total = calcularTotalPedido(productos, descuento);

  if (typeof total === 'string') {
    return total; // Devuelve el error (ej. "Error: no hay productos...")
  }

  if (total > 5000) {
    return "Error: Pedido excede el límite de S/5000";
  }

  return total;
}

module.exports = { verificarLimite };