/**
 * Utilidades de persistencia en LocalStorage y formateo de datos.
 */

const ORDERS_STORAGE_KEY = 'sweet_moments_orders_v1';
const CART_STORAGE_KEY = 'sweet_moments_cart_v1';

export function formatCurrency(amount) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  })
    .format(amount)
    .replace('US$', '$')
    .trim();
}

export function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Error al leer pedidos desde LocalStorage:', error);
    return [];
  }
}

export function saveOrders(orders) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch (error) {
    console.error('Error al guardar pedidos en LocalStorage:', error);
  }
}

export function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Error al leer el carrito desde LocalStorage:', error);
    return [];
  }
}

export function saveCart(cartItems) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  } catch (error) {
    console.error('Error al guardar el carrito en LocalStorage:', error);
  }
}

export function generateOrderCode() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SM-${randomDigits}`;
}
